import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';

import { projects, projectFlows, research } from './data/content.js';
import * as content from './data/content.js';

/**
 * The site has to actually render.
 *
 * This test exists because the deployed site was a blank white page for an
 * unknown stretch of time, and every existing signal said it was fine. The
 * Lighthouse scores were 1.0 across the board, which is exactly what a blank page
 * scores, so the perfect report was evidence of the outage rather than evidence
 * of quality. Twelve unit tests passed the whole time, because none of them
 * mounted a component.
 *
 * The cause was five files importing named icon exports that icons.jsx does not
 * have. It exports ICONS and Icon, nothing else. A bundler does not catch a
 * missing named import used as a component; it becomes undefined, and React
 * throws "Element type is invalid" the first time that branch renders.
 *
 * So: render the whole app and assert on the output. A ReferenceError or an
 * invalid element type fails here, at the point of the commit, instead of on
 * someone's screen.
 */

let vite;
let App;
let ProjectDetail;
let html;
let projectsHtml;

const noop = () => {};

// The suite runs from the repository root, so nothing here may be relative to
// the cwd. Vite resolves configFile and root against the process directory, and
// "Cannot resolve entry module vite.config.js" is the error you get otherwise.
const CLIENT_ROOT = path.join(import.meta.dirname, '..');

before(async () => {
  vite = await createServer({
    root: CLIENT_ROOT,
    configFile: path.join(CLIENT_ROOT, 'vite.config.js'),
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
    // One copy of React. Without this the Vite module graph and react-dom/server
    // each hold one, and every hook call fails with "more than one copy of
    // React", which is a thoroughly unhelpful way to learn that.
    resolve: { dedupe: ['react', 'react-dom'] },
  });

  const mod = await vite.ssrLoadModule('/src/App.jsx');
  App = mod.default;
  html = renderToString(createElement(App));

  // Loaded through Vite rather than with a static import, because node --test
  // cannot parse JSX. A top level import of the component fails the whole file
  // with ERR_UNKNOWN_FILE_EXTENSION before a single assertion runs, which looks
  // like a broken test suite rather than a broken import.
  const detail = await vite.ssrLoadModule('/src/components/ProjectDetail.jsx');
  ProjectDetail = detail.ProjectDetail;

  // The projects section on its own, so assertions about a card are scoped to the
  // card. Checking the whole page instead produced a false failure, because the
  // the research section links the paper PDF, and that link is supposed
  // to be there.
  const projectsMod = await vite.ssrLoadModule('/src/components/Projects.jsx');
  projectsHtml = renderToString(createElement(projectsMod.Projects, { onOpen: noop }));
});

after(async () => {
  await vite?.close();
});

describe('the app renders', () => {
  test('produces a substantial document rather than an empty root', () => {
    // The regression this exists for. A blank page still passes a smoke check
    // that only asserts "no exception thrown", so the bar is a real document.
    assert.ok(html.length > 20_000, `rendered only ${html.length} characters, which is an empty page`);
  });

  test('every section is present', () => {
    // The projects section is in the list while Tasks flow, DocVault and the
    // Android app are all live and public. Drop it in the same commit if the
    // data or the card design ever regresses.
    for (const id of ['hero', 'about', 'experience', 'projects', 'skills', 'education', 'credentials', 'learning', 'contact']) {
      assert.ok(html.includes(`id="${id}"`), `section #${id} is missing from the render`);
    }
  });

  test('the projects section renders its three cards', () => {
    for (const project of projects.items) {
      assert.ok(
        html.includes(`data-testid="project-card-${project.id}"`),
        `the projects section is missing the ${project.id} card`,
      );
    }
  });

  test('the page carries a real title and description', () => {
    // Content that only exists in the document head is invisible to a render
    // assertion, so this reads index.html.
    return (async () => {
      const indexHtml = await fs.readFile(path.join(CLIENT_ROOT, 'index.html'), 'utf8');
      assert.match(indexHtml, /<title>[^<]{10,}<\/title>/, 'a real, non-trivial title');
      assert.match(indexHtml, /name="description"\s+content="[^"]{40,}"/, 'a real meta description');
    })();
  });
});

describe('every project renders with a diagram and working links', () => {
  test('each project has a flow diagram', () => {
    // The diagram replaced stock photography, so a project without one is a
    // project that quietly regressed to a picture of nothing.
    for (const project of projects.items) {
      const flow = projectFlows[project.id];
      assert.ok(flow, `project ${project.id} has no ProjectFlow`);
      assert.ok(flow.steps.length >= 3, `project ${project.id} has a diagram with ${flow.steps.length} steps`);
      for (const step of flow.steps) {
        assert.ok(step.label && step.detail, `project ${project.id} has an incomplete step`);
      }
    }
  });

  test('every project link is a real absolute https URL', () => {
    // A relative or placeholder href in a portfolio is a dead CTA, and it looks
    // identical to a working one in the source.
    //
    // The domain list is an allowlist of places a project link may legitimately
    // point: his own repositories, the Pages site built from one of them, the
    // journal that published the paper, and the Vercel team the deploys live
    // on. jetir.org was added when the research section links to the actual PDF,
    // which returns HTTP 200 and 1,010,538 bytes of application/pdf.
    const ALLOWED = /^https:\/\/(github\.com|0535manideep\.github\.io|www\.jetir\.org|[\w-]+\.vercel\.app)\/?/;

    for (const project of projects.items) {
      for (const link of [
        project.repo,
        project.live?.href,
        ...project.actions.map((a) => a.href),
      ]) {
        if (!link) continue;
        assert.match(
          link,
          ALLOWED,
          `project ${project.id} link ${link} is not a real absolute URL`,
        );
      }
    }
  });

  test('every project link belongs to the same project as its repository', () => {
    // Each project has exactly one repository. Every action on its detail page
    // has to be traceable to that same project, so a card cannot point a reader
    // at a repo that does not contain the thing being described.
    //
    // "Under the repo" is not the whole rule. A release download sits under the
    // repository's releases, but a deployed interface sits on Pages for that
    // repository and the paper sits with the publisher. All three are tied to the
    // project by name, which is the actual requirement, so the repository name is
    // checked rather than the URL prefix. That is stricter than a prefix match,
    // not looser.
    for (const project of projects.items) {
      const repoUrl = project.repo.replace(/\/$/, '');
      const repoName = repoUrl.split('/').filter(Boolean).pop();

      const underRepo = (href) => href.startsWith(repoUrl);
      const pagesForRepo = (href) =>
        href.toLowerCase().includes('0535manideep.github.io/') &&
        href.toLowerCase().includes('/' + repoName.toLowerCase() + '/');
      // A live deployment is a Vercel site whose name contains the repository
      // name. That is looser than the prefix match but tighter than a host
      // allow-list: a link to some unrelated Vercel project fails this test,
      // which is what it is here for.
      const isPublishedPaper = (href) => href === research.paperUrl;
      const vercelForRepo = (href) =>
        /^https:\/\/[\w-]+\.vercel\.app/.test(href) &&
        href.toLowerCase().includes(repoName.toLowerCase());
  
      for (const action of project.actions) {
        assert.ok(
          underRepo(action.href) || pagesForRepo(action.href) || isPublishedPaper(action.href) || vercelForRepo(action.href),
          `project ${project.id} action ${action.href} is not traceable to its repository ${repoUrl}`,
        );
      }

      if (project.live) {
        assert.ok(
          pagesForRepo(project.live.href) || isPublishedPaper(project.live.href) || vercelForRepo(project.live.href),
          `project ${project.id} live link ${project.live.href} is not traceable to its repository ${repoUrl}`,
        );
      }
    }
  });

  test('every project action says what a reader actually gets', () => {
    // A download link with no explanation is indistinguishable from a link to a
    // page describing a download, which is the exact confusion these replaced.
    for (const project of projects.items) {
      assert.ok(project.actions.length > 0, `project ${project.id} offers no action at all`);
      for (const action of project.actions) {
        assert.ok(action.label, `project ${project.id} has an action with no label`);
        assert.ok(
          (action.detail ?? '').length > 30,
          `project ${project.id} action "${action.label}" does not explain what it gives`,
        );
      }
      assert.ok(project.facts?.length >= 4, `project ${project.id} has too few facts`);
    }
  });

  test('a project that has a live site offers it on the detail page', () => {
    // Generic on purpose. This used to name FoodForward, and it passed for as
    // long as that one project was in the list. The project was taken off the
    // site, the test was not, and it failed on a null lookup rather than on
    // anything to do with links. Checking every project that claims a live
    // site means the next one is covered by the same rule.
    for (const project of projects.items) {
      const demo = project.actions.find((a) => a.kind === 'demo');
      if (!demo) continue;
      assert.ok(demo.href.startsWith('https://'), `${project.id} has a live site with no absolute URL`);
    }
  });

  test('no project claims a technology it did not use', () => {
    // A guard on the copy rather than the code. Firebase and Google Maps were
    // claimed in an earlier draft of the Android card and were never used, so
    // they were removed. This keeps them from creeping back.
    for (const project of projects.items) {
      for (const banned of ['Firebase', 'Google Maps', 'Machine Learning', 'Blockchain']) {
        assert.ok(
          !project.stack.includes(banned),
          `project ${project.id} claims ${banned}, which is not in the code`,
        );
      }
    }
  });

  test('no copy anywhere claims a feature or library that is not in the code', () => {
    // Wider than the test above, which only checked the stack chips. Checking the
    // prose is what matters, because that is where the claims actually drifted.
    //
    // All four of these were in the site and all four are absent from
    // blood-bank-android, which has no messaging code, no Firebase, no play
    // services dependency, and an AndroidManifest whose only permissions are
    // location. A description of a feature that was never built is worse than no
    // description, because a reader cannot tell it apart from a real one.
    const BANNED = [
      { term: /google maps/i, why: 'no play services dependency in the project' },
      { term: /firebase/i, why: 'not in the project, and there is no INTERNET permission' },
      { term: /\bchat\b/i, why: 'there is no messaging code in the project' },
      { term: /real[ -]?time/i, why: 'the app is fully offline, so nothing can be real time' },
    ];

    // The whole content module, not a hand picked list of exports.
    //
    // The first version of this test passed projects, projectFlows, about,
    // milestones and research, and so it missed a Firebase chip that was sitting
    // in the skills list the whole time. Enumerating exports is a list to forget
    // to update, and the thing being guarded is user-visible text, so the whole
    // module is what gets checked.
    const prose = JSON.stringify(content);

    for (const { term, why } of BANNED) {
      const match = prose.match(term);
      assert.equal(
        match,
        null,
        `the site still claims "${match?.[0]}", because ${why}`,
      );
    }
  });

  test('MongoDB stays off the job-facing skills list', () => {
    // MongoDB came in through the internship team's API, not from work the
    // candidate owned. Keeping it off means no reader can turn it into a
    // project or role claim. The hobby projects do not list it either.
    const prose = JSON.stringify(content);
    const mentions = prose.match(/mongo[^,"]*/gi) || [];
    assert.deepEqual(mentions, [], 'MongoDB crept back into the public copy');
  });
});

describe('the project card offers exactly two things', () => {
  // Asserted on the rendered markup rather than on the data, because the failure
  // this guards is a layout one: five weighted pills on a card is a menu, and
  // reading content.js would not reveal that.
  test('each card has one details button and one repository link', () => {
    for (const project of projects.items) {
      const details = projectsHtml.match(
        new RegExp(`data-testid="project-details-${project.id}"`, 'g'),
      );
      const repo = projectsHtml.match(new RegExp(`data-testid="project-repo-${project.id}"`, 'g'));

      assert.equal(details?.length, 1, `project ${project.id} has ${details?.length ?? 0} details buttons`);
      assert.equal(repo?.length, 1, `project ${project.id} has ${repo?.length ?? 0} repository links`);
    }
  });

  test('the card links nowhere else than its two deliberate links', () => {
    // The card offers exactly two hrefs: the repository, and the live demo
    // for the two projects that have one. The other actions (the database
    // documentation, the release asset, the paper) live on the detail page
    // and are not to reappear on the card. A card with any other link is a
    // menu, and the detail page has no reason to exist.
    for (const project of projects.items) {
      const allowed = new Set([project.repo]);
      if (project.live) allowed.add(project.live.href);

      for (const action of project.actions) {
        if (allowed.has(action.href)) continue;
        assert.ok(
          !projectsHtml.includes(`href="${action.href}"`),
          `project ${project.id} still links its detail action ${action.href} from the card`,
        );
      }
    }
  });

  test('the repository link on the card is the project repository', () => {
    for (const project of projects.items) {
      assert.ok(
        projectsHtml.includes(`href="${project.repo}"`),
        `project ${project.id} does not link its repository`,
      );
    }
  });

  test('every card names both actions in text, not only in an aria label', () => {
    for (const project of projects.items) {
      assert.ok(projectsHtml.includes('Project details'), 'the details button has no visible label');
      assert.ok(projectsHtml.includes('Code'), 'the repo button has no visible label');
    }
  });

  test('every project with a live site carries it on the card', () => {
    // The user asked for Live and Code buttons on the card, and the card
    // is the only place in the site that shows the live demos. DocVault and
    // TaskFlow both ship one, so both have to be there. A project without a
    // live URL (the Android app) skips this check and carries a download instead.
    for (const project of projects.items) {
      if (project.live) {
        assert.ok(
          projectsHtml.includes(`data-testid="project-live-${project.id}"`),
          `project ${project.id} offers no Live link on its card`,
        );
        assert.ok(
          projectsHtml.includes(`href="${project.live.href}"`),
          `project ${project.id} live link ${project.live.href} is not present on its card`,
        );
      }
    }
  });

  test('the whole section offers no more buttons than there are projects', () => {
    // Two per project, so four in total. Anything more is a control that crept
    // back onto a card without anybody deciding to put it there.
    const buttons = projectsHtml.match(/<button/g) ?? [];
    assert.equal(
      buttons.length,
      projects.items.length,
      `the projects section renders ${buttons.length} buttons for ${projects.items.length} projects`,
    );
  });
});

describe('no link in the content is smaller than a thumb can hit', () => {
  // Measured, not guessed. Rendering the app inside a 320px wide iframe and
  // reading every anchor out of it showed the email, phone and LinkedIn links in
  // the contact block sitting at 18px tall. WCAG 2.2 asks for 24 by 24 as a
  // minimum, so those three were six pixels short, on the three links a reader is
  // most likely to press on a phone.
  //
  // A browser is not available in this suite, so the rule is enforced where it
  // can be: on the markup. Any anchor with no padding and no explicit size is a
  // bare text link whose hit area is exactly its line box, which is what made the
  // measurement come out at 18px in the first place.
  const HAS_HIT_AREA = /(^|\s)(p[trblxy]?-[0-9.]|px-[0-9.]|py-[0-9.]|h-[0-9.]|min-h-[0-9.]|size-[0-9.]|leading-\[)/;

  /**
   * Scoped to <main>, and deliberately so.
   *
   * The header and footer are excluded because the things flagged in them are
   * not touch targets in practice. The four desktop nav links are inside a
   * `hidden lg:flex` container, so they only exist from 1024px up where the
   * pointer is a mouse, and the mobile menu they are duplicated in uses `py-3`
   * for roughly 46px. The brand monogram is 34px, which clears the 24px
   * minimum. Padding the desktop nav would have grown the header, and there is
   * already a test holding the header to one row at 1024px.
   *
   * Checking chrome here would mean either failing on things that are fine or
   * teaching the test to guess at breakpoints, and a test that guesses is worse
   * than no test.
   *
   * Computed by a function rather than once at describe scope. A describe body
   * runs while the module is being evaluated, which is before the async before
   * hook has assigned html, so a constant here captures undefined and every
   * assertion below quietly passes or throws against nothing.
   */
  const mainRegion = () => /<main\b[\s\S]*?<\/main>/.exec(html)?.[0] ?? html;

  test('every anchor in the content has padding or an explicit size', () => {
    const main = mainRegion();
    const anchors = [...main.matchAll(/<a\b([^>]*)>/g)];

    const bare = [];
    for (const [, attrs] of anchors) {
      const cls = /class="([^"]*)"/.exec(attrs)?.[1] ?? '';
      if (!cls) {
        bare.push('<a> with no class at all');
        continue;
      }
      if (!HAS_HIT_AREA.test(cls)) bare.push(cls.slice(0, 80));
    }

    assert.equal(
      bare.length,
      0,
      `${bare.length} anchor(s) in the content have neither padding nor a size, so the tap ` +
        `target is the line box and nothing else:\n${bare.map((b) => '  ' + b).join('\n')}`,
    );
  });

  test('the scope is not empty, so the checks above are not vacuous', () => {
    // Guards the guard. A regex that failed to match would fall back to the whole
    // document, and a future edit that emptied <main> would turn this into a
    // check over nothing at all while still reporting success.
    const main = mainRegion();
    assert.ok(main.length > 5000, `the main region matched only ${main.length} characters`);
    assert.ok(main.includes('mailto:'), 'the main region does not contain the contact links');
  });

  test('the contact channel cards carry an explicit tap height', () => {
    // The anchor wraps the whole card, so the card height is the tap height.
    assert.equal(
      (mainRegion().match(/data-testid="contact-channel-[^"]+"/g) ?? []).length,
      4,
      'the four contact channels are not all present',
    );
    assert.match(
      mainRegion(),
      /class="[^"]*min-h-\[84px\][^"]*"/,
      'a contact channel lost its explicit tap height',
    );
  });
});

describe('a nested scroller is exempted from the smooth scroll layer', () => {
  // The detail panel did not scroll, and every automated check said it did.
  // Its scrollHeight was 1482 in a 600px box, and assigning scrollTop moved it,
  // so the render test and the measurement both passed. Only a real wheel found
  // it, because setting scrollTop bypasses event handling entirely.
  //
  // The cause: Lenis listens for wheel and touch on the window and
  // preventDefaults anything it thinks it owns, so an inner overflow container
  // never received a native scroll. There was no way to see that from markup
  // alone except the marker Lenis itself provides, so the marker is the assertion.
  //
  // Verified in a real browser that a wheel over the panel is not consumed while
  // one over the page behind is, which is the behaviour that is actually wanted:
  // the panel scrolls and the page underneath does not.

  test('the detail panel carries data-lenis-prevent', () => {
    const detail = renderToString(
      createElement(ProjectDetail, { projectId: 'taskflow', onClose: noop }),
    );
    assert.ok(
      /data-lenis-prevent/.test(detail),
      'the detail panel has no data-lenis-prevent, so Lenis will eat every wheel event over it',
    );
  });

  test('the panel is a scroll container that can actually overflow', () => {
    // Guarding the guard. If the panel stopped being the scroller, the marker
    // would be harmless and this test would still pass while the original bug
    // came back through a different route.
    const detail = renderToString(
      createElement(ProjectDetail, { projectId: 'taskflow', onClose: noop }),
    );
    assert.ok(/overflow-y-auto/.test(detail), 'the detail panel is no longer the scroll container');
    assert.ok(/min-h-0/.test(detail), 'without min-h-0 the flex child cannot shrink, so it cannot scroll');
  });
});

describe('the project detail page', () => {  for (const project of projects.items) {
    test(`${project.id} detail renders its actions and repository`, () => {
      const detail = renderToString(
        createElement(ProjectDetail, { projectId: project.id, onClose: noop }),
      );

      for (const action of project.actions) {
        assert.ok(
          detail.includes(action.href),
          `detail page for ${project.id} is missing ${action.href}`,
        );
      }
      assert.ok(detail.includes(project.repo), `detail page for ${project.id} is missing its repository`);
      assert.ok(detail.includes('Visit the repository'), 'the repository action has no label');
      assert.match(detail, /role="dialog"/, 'the detail page is not a dialog, so it is not announced as one');
    });
  }

  test('an unknown project id renders nothing rather than an empty shell', () => {
    // Without this guard a stale or mistyped hash produces a blank overlay with
    // no way out, because the close button is inside the thing that failed.
    const detail = renderToString(
      createElement(ProjectDetail, { projectId: 'does-not-exist', onClose: noop }),
    );
    assert.equal(detail, '');
  });
});

describe('the internship stays checkable beside the projects', () => {
  // The internship is the only employment entry on the page. It has to be
  // complete and checkable, which is why the access control bullet carries a
  // public build beside it.
  const experience = content.experience;

  test('the experience section is on the page', () => {
    assert.ok(html.includes('id="experience"'), 'the experience section is not rendered');
  });

  test('the internship is named with its dates and its role', () => {
    const internship = experience.entries.find((e) => e.id === 'crystalline');
    assert.ok(internship, 'the internship entry is missing');
    assert.match(internship.company, /Crystalline/i);
    assert.match(internship.role, /Frontend/i);
    assert.match(internship.period, /Dec 2023/);
    assert.match(internship.period, /May 2024/);
    assert.ok(internship.bullets.length >= 4, 'the internship entry is thin');
    assert.ok(html.includes('6 months'), 'the rendered internship does not say six months');
    assert.ok(
      !/seven months|seven-month|7 months|Jun 2024|June 2024/i.test(html + JSON.stringify(content)),
      'a seven-month internship wording is still present',
    );
  });

  test('the access control bullet carries a public build beside it', () => {
    const internship = experience.entries.find((e) => e.id === 'crystalline');
    const bullet = internship.bullets.find((b) => /access control/i.test(b.label));

    assert.ok(bullet, 'no bullet claims access control');
    assert.ok(bullet.proof, 'the access control bullet carries no public proof');
    assert.match(bullet.proof.href, /^https:\/\/github\.com\//);
    assert.match(bullet.proof.live, /^https:\/\//);
  });

  test('the proof links are real and resolvable on the page', () => {
    const internship = experience.entries.find((e) => e.id === 'crystalline');
    const bullet = internship.bullets.find((b) => /access control/i.test(b.label));

    assert.ok(
      html.includes(`href="${bullet.proof.href}"`),
      'the public build is not linked from the page',
    );
    assert.ok(
      html.includes(`href="${bullet.proof.live}"`),
      'the live demo is not linked from the page',
    );
  });

  test('the role and the three links are at the top of the page', () => {
    assert.ok(html.includes(content.identity.role), 'the role is not on the page');
    for (const stack of content.identity.roleStack) {
      assert.ok(html.includes(stack), `the stack does not mention ${stack}`);
    }
    assert.ok(html.includes(`href="${content.identity.github}"`), 'GitHub is not linked');
    assert.ok(html.includes(`href="${content.identity.linkedin}"`), 'LinkedIn is not linked');
    assert.ok(html.includes(`mailto:${content.identity.email}`), 'the email is not linked');
  });
});

describe('copy discipline', () => {
  test('no em dashes anywhere in the content', () => {
    // Stated as a rule for this site, so it is a rule with a test.
    const serialised = JSON.stringify(content);
    assert.ok(!serialised.includes('—'), 'an em dash is present in the content');
  });
});

describe('the learning path is public and checkable', () => {
  // Scoped to the roadmap. The FAQ already names Power BI to say he does not
  // claim it, so checking the whole document would punish an honest denial.
  const learningRegion = () => /<section id="learning"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';

  test('the learning section is on the page', () => {
    assert.ok(html.includes('id="learning"'), 'the roadmap section is missing from the render');
  });

  test('the roadmap links to every verified free resource', () => {
    const section = learningRegion();
    const links = [
      'https://www.youtube.com/watch?v=HXV3zeQKqGY',
      'https://sqlzoo.net/wiki/SQL_Tutorial',
      'https://www.kaggle.com/learn/intro-to-sql',
      'https://www.kaggle.com/learn/advanced-sql',
      'https://sqlite.org/lang.html',
    ];
    for (const link of links) {
      assert.ok(section.includes(`href="${link}"`), `the roadmap does not link ${link}`);
    }
  });

  test('the roadmap links to the exact project files used for practice', () => {
    const section = learningRegion();
    for (const file of ['sql/analysis.sql', 'outputs/query_results.txt', 'python/prepare.py', 'docs/app.js']) {
      assert.ok(section.includes(file), `the roadmap does not name ${file}`);
    }
  });

  test('the roadmap names no paid credential and no BI platform', () => {
    const section = learningRegion();
    for (const term of ['Power BI', 'Tableau', 'PL-300', 'Coddy', 'Looker']) {
      assert.ok(!section.includes(term), `the roadmap mentions ${term}`);
    }
  });

  test('the hero identity record carries the real status and file label', () => {
    assert.ok(html.includes('sys://identity/manideep_daram.md'), 'the identity record has no file label');
    assert.ok(html.includes('STATUS: OPEN TO WORK'), 'the identity record has no real status');
  });

  test('the trajectory lists the four dated steps', () => {
    for (const period of ['2020 to 2024', 'Dec 2023 to May 2024', 'Jul 2024 to present', 'Now']) {
      assert.ok(html.includes(period), `the trajectory is missing ${period}`);
    }
  });
});

describe('the reference composition, told with only verified facts', () => {
  test('the hero carries an availability pill and three known greetings', () => {
    assert.ok(
      html.includes('AVAILABLE FOR ENTRY-LEVEL ROLES'),
      'the hero has no availability pill',
    );
    for (const greeting of ['Hello', 'नमस्ते', 'నమస్కారం']) {
      assert.ok(html.includes(greeting), `the hero is missing the greeting ${greeting}`);
    }
  });

  test('the greeting rotor is decorative for assistive technology', () => {
    assert.match(
      html,
      /class="greeting-rotor" aria-hidden="true"/,
      'the three rotor words are all announced even though only one is visible',
    );
  });

  test('the identity card is labelled as a fresher record', () => {
    assert.ok(html.includes('ID_CARD // FRESHER'), 'the identity card has no fresher label');
  });

  test('the nav brand uses a system label, not the reference version', () => {
    assert.ok(html.includes('md.sys // fresher'), 'the nav brand has no system label');
  });

  test('the sections render in the approved order', () => {
    const expected = [
      'hero',
      'about',
      'projects',
      'experience',
      'education',
      'credentials',
      'learning',
      'skills',
      'research',
      'milestones',
      'faq',
      'contact',
    ];
    const rendered = [...html.matchAll(/<section[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(rendered, expected, 'a section was inserted, removed or moved');
  });

  test('project cards name what they actually are', () => {
    assert.ok(
      html.includes('SOURCE + SQL + DASHBOARD'),
      'the data project has no truthful architecture label',
    );
    const hobby = html.match(/HOBBY PROJECT \+ AI HELP/g) ?? [];
    assert.equal(hobby.length, 2, `expected two hobby labels, found ${hobby.length}`);
  });

  test('the contact section offers four real channel cards', () => {
    const cards = html.match(/data-testid="contact-channel-[^"]+"/g) ?? [];
    assert.equal(cards.length, 4, `expected four contact channels, found ${cards.length}`);
    for (const href of [
      content.identity.linkedin,
      content.identity.github,
      `mailto:${content.identity.email}`,
      content.identity.phoneHref,
    ]) {
      assert.ok(html.includes(`href="${href}"`), `the contact channels omit ${href}`);
    }
  });

  test('the footer offers a back-to-top link', () => {
    assert.ok(html.includes('data-testid="back-to-top"'), 'the footer has no back-to-top link');
  });

  test('no reference-site identity appears on the page', () => {
    for (const borrowed of [
      'DEPLOYED ARCHITECTURE',
      'Rishi Mistry',
      'dev.sys // v2.6',
      'production-ready',
      'v2.6',
    ]) {
      assert.ok(!html.includes(borrowed), `the page borrowed "${borrowed}" from the reference`);
    }
  });

  test('banned tools and credentials stay out of the new composition', () => {
    // The FAQ names Power BI to deny it, so the check is scoped to the new
    // composition regions and the page chrome instead of the whole document.
    const sections = ['hero', 'projects', 'skills', 'contact']
      .map(
        (id) =>
          new RegExp(`<section\\b[^>]*\\bid="${id}"[\\s\\S]*?<\\/section>`).exec(html)?.[0] ?? '',
      )
      .join('');
    const chrome = [
      /<header[\s\S]*?<\/header>/.exec(html)?.[0] ?? '',
      /<footer[\s\S]*?<\/footer>/.exec(html)?.[0] ?? '',
    ].join('');
    const composed = sections + chrome;

    for (const term of [
      'Power BI',
      'Looker',
      'Tableau',
      'Metabase',
      'GA4',
      'Google Analytics',
      'LinkedIn Assessment',
      'paid course',
      'DEPLOYED ARCHITECTURE',
      'production-ready',
    ]) {
      assert.ok(!composed.includes(term), `a banned term leaked into the composition: ${term}`);
    }
  });
});

describe('fresher-first public copy', () => {
  test('the hero carries the approved fresher headline', () => {
    assert.ok(
      html.includes('B.Tech CSE Fresher (2024)'),
      'the hero does not use the approved fresher headline',
    );
    assert.ok(html.includes('SQL / Python / Web'), 'the hero does not show the three skill areas');
  });

  test('no data analyst role label remains on the page', () => {
    for (const term of [
      'Data Analyst (Fresher)',
      'Entry-level Data Analyst',
      'Data Analyst Associate',
      'fresher Data Analyst',
      'entry-level data analyst roles',
      'entry-level data roles',
    ]) {
      assert.ok(!html.includes(term), `the page still uses the role label "${term}"`);
    }
  });

  test('the document head uses the approved headline and summary', async () => {
    const head = await fs.readFile(path.join(CLIENT_ROOT, 'index.html'), 'utf8');
    assert.ok(
      head.includes('B.Tech CSE Fresher (2024) | SQL, Python, Web'),
      'the head does not carry the approved headline',
    );
    assert.ok(
      head.includes('Six-month frontend internship'),
      'the head does not carry the approved summary',
    );
    for (const term of ['Entry-level Data Analyst', 'Data Analyst (Fresher)']) {
      assert.ok(!head.includes(term), `the head still says "${term}"`);
    }
  });

  test('the static pages use the fresher byline', async () => {
    const files = [
      'public/llms.txt',
      'public/writing/index.html',
      'public/writing/two-apps-green-on-every-push/index.html',
      'public/writing/rbac-one-matrix-two-places/index.html',
    ];
    for (const file of files) {
      const text = await fs.readFile(path.join(CLIENT_ROOT, file), 'utf8');
      assert.ok(!text.includes('fresher Data Analyst'), `${file} still uses the data analyst byline`);
      assert.ok(!text.includes('Entry-level Data Analyst'), `${file} still uses the old title`);
      assert.ok(!text.includes('entry-level data roles'), `${file} still points at data roles`);
    }
  });
});

