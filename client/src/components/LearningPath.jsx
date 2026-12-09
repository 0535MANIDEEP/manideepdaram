import { learningPath } from '../data/content.js';
import { SectionHeading } from './SectionHeading.jsx';
import { Reveal, RevealGroup, RevealItem } from './Reveal.jsx';

/**
 * A study path, not a performance. Each phase points to a free source and to
 * the file in the public repository where that step happened, so a reader can
 * follow it without buying anything or asking for anything.
 */
export function LearningPath() {
  return (
    <section id="learning" className="border-y border-line bg-ink-raised py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading title={learningPath.heading} lede={learningPath.lede} id="learning-heading" />

        <Reveal delay={0.05} className="mt-14 overflow-hidden rounded-surface border border-line bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-ink px-5 py-3">
            <span className="font-mono text-[11px] tracking-[0.14em] text-accent">{learningPath.file}</span>
            <span className="font-mono text-[11px] tracking-[0.14em] text-verified">{learningPath.status}</span>
          </div>
          <ol className="divide-y divide-line">
            {learningPath.phases.map((phase, i) => (
              <li key={phase.day} className="grid grid-cols-1 gap-3 px-5 py-5 sm:grid-cols-12 sm:gap-5">
                <div className="sm:col-span-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{phase.day}</span>
                </div>
                <div className="sm:col-span-4">
                  <p className="text-sm font-semibold text-primary">{phase.title}</p>
                  <p className="mt-1 font-mono text-[11px] text-muted">{String(i + 1).padStart(2, '0')} / 07</p>
                </div>
                <div className="sm:col-span-6">
                  <p className="text-sm leading-relaxed text-secondary">{phase.detail}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <a
                      href={phase.resource.href}
                      target={phase.resource.href.startsWith('https://github.com') ? undefined : '_blank'}
                      rel={phase.resource.href.startsWith('https://github.com') ? undefined : 'noreferrer noopener'}
                      className="py-2 font-mono text-[11px] text-accent underline decoration-accent-40 underline-offset-4 transition-colors hover:text-primary"
                    >
                      {phase.resource.label}
                    </a>
                    <span className="font-mono text-[11px] text-muted">{phase.file}</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-surface border border-line bg-surface px-5 py-4">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Pipeline</span>
          {learningPath.pipeline.map((step, i) => (
            <span key={step} className="flex items-center gap-3">
              {i > 0 ? <span className="text-accent-40" aria-hidden="true">â†’</span> : null}
              <span className="font-mono text-[11px] text-primary">{step}</span>
            </span>
          ))}
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h3 id="resources-heading" className="text-xl font-bold tracking-tight text-primary">
              Free resources
            </h3>
            <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-secondary">
              All five are free to open. Three are course or exercise pages, one is a full video course and one is the reference manual for the database I used.
            </p>
            <RevealGroup className="mt-6 space-y-3" stagger={0.08}>
              {learningPath.resources.map((item) => (
                <RevealItem key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="edge-lit flex flex-col gap-1 rounded-surface bg-surface px-5 py-4 transition-colors hover:bg-surface-hover sm:flex-row sm:items-baseline sm:justify-between sm:gap-5"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-primary">{item.label}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-secondary">{item.use}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">{item.issuer}</span>
                  </a>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <div className="lg:col-span-5">
            <h3 id="repo-files-heading" className="text-xl font-bold tracking-tight text-primary">
              Files used in the project
            </h3>
            <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-secondary">
              Open any file while following the phases above. The repository is public and every result in the README comes from these files.
            </p>
            <Reveal delay={0.1} className="mt-6 overflow-hidden rounded-surface border border-line bg-surface">
              <ul className="divide-y divide-line">
                {learningPath.repoFiles.map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center justify-between gap-4 px-5 py-4 font-mono text-[11px] text-primary transition-colors hover:bg-surface-hover hover:text-accent"
                    >
                      <span>{item.path}</span>
                      <span className="text-accent-40" aria-hidden="true">â†—</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
