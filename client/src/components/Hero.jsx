import { ArrowRight, ArrowDown, Icon } from './icons.jsx';
import { hero, identity } from '../data/content.js';

export function Hero() {
  return (
    <section id="hero" className="border-b border-line bg-ink-raised">
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            {hero.eyebrow}
          </p>

          <h1
            data-testid="hero-headline"
            className="mt-3 text-[clamp(2.5rem,7vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight text-primary"
          >
            {identity.name}
          </h1>

          <p className="mt-4 text-lg font-semibold text-primary sm:text-xl">{identity.role}</p>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Core skills">
            {identity.roleStack.map((skill) => (
              <li
                key={skill}
                className="rounded-pill border border-line bg-ink px-3 py-1 text-xs font-medium text-secondary"
              >
                {skill}
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
            {hero.subtext}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.target}
              data-testid="hero-request-resume-btn"
              className="inline-flex min-h-11 items-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-white transition hover:opacity-90"
            >
              {hero.primaryCta.label}
              <ArrowRight size={16} weight="bold" />
            </a>
            <a
              href={hero.secondaryCta.target}
              data-testid="hero-explore-work-btn"
              className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-line-strong bg-ink-raised px-6 text-sm font-semibold text-primary transition hover:border-accent"
            >
              {hero.secondaryCta.label}
              <ArrowDown size={16} weight="bold" />
            </a>
          </div>

          <p className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={identity.github}
              target="_blank"
              rel="noreferrer noopener"
              data-testid="hero-github-link"
              className="inline-flex min-h-11 items-center gap-2 rounded-pill px-4 text-sm font-medium text-secondary transition hover:text-primary"
            >
              <Icon name="githubLogo" size={16} weight="fill" />
              GitHub
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              data-testid="hero-linkedin-link"
              className="inline-flex min-h-11 items-center gap-2 rounded-pill px-4 text-sm font-medium text-secondary transition hover:text-primary"
            >
              <Icon name="linkedinLogo" size={16} weight="fill" />
              LinkedIn
            </a>
            <a
              href={`mailto:${identity.email}`}
              data-testid="hero-email-link"
              className="inline-flex min-h-11 items-center gap-2 rounded-pill px-4 text-sm font-medium text-secondary transition hover:text-primary"
            >
              <Icon name="envelopeSimple" size={16} weight="fill" />
              Email
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
