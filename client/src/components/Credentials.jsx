import { credentials } from '../data/content.js';
import { SectionHeading, DataLabel } from './SectionHeading.jsx';
import { RevealGroup, RevealItem } from './Reveal.jsx';

/**
 * Layout family: a three-column card grid. Course completions are listed as
 * facts with issuer verification links, not as a skills claim.
 */
export function Credentials() {
  return (
    <section id="credentials" className="border-y border-line bg-ink-raised py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          title={credentials.heading}
          lede={credentials.lede}
          id="credentials-heading"
        />

        <RevealGroup className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3" stagger={0.1}>
          {credentials.items.map((item) => (
            <RevealItem key={item.id}>
              <article
                data-testid={`credential-${item.id}`}
                className="flex h-full flex-col rounded-surface border border-line bg-surface p-7"
              >
                <DataLabel>{item.issuer}</DataLabel>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-primary">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary">{item.detail}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-6 inline-flex w-fit items-center gap-2 border-b border-accent-40 pb-1 font-mono text-xs text-accent transition-colors hover:border-accent"
                >
                  {item.linkLabel}
                  <span aria-hidden="true">â†—</span>
                </a>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
