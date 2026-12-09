import { about } from '../data/content.js';
import { SectionHeading } from './SectionHeading.jsx';
import { Reveal } from './Reveal.jsx';

/**
 * Asymmetric two column: narrative left, a plain capability list right.
 * No icon cards, so the section stays quieter than the projects.
 */
export function About() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="container-page grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading title={about.heading} id="about-heading" />

          <Reveal delay={0.05} className="mt-8 space-y-5">
            {about.body.map((paragraph, i) => (
              <p key={i} className="max-w-[62ch] text-base leading-relaxed text-secondary">
                {paragraph}
              </p>
            ))}
          </Reveal>

        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <dl className="space-y-5 border-l border-line pl-6">
              {about.strengths.map((s) => (
                <div key={s.label}>
                  <dt className="text-sm font-semibold text-primary">{s.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-secondary">{s.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
