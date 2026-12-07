import { ArrowRight, ArrowDown, Icon } from './icons.jsx';
import { hero, identity } from '../data/content.js';

export function Hero() {
  return (
    <section id="hero" className="bg-white">
      <div className="container-page py-16 sm:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            {hero.eyebrow}
          </p>

          <h1
            data-testid="hero-headline"
            className="mt-3 text-[clamp(2rem,6vw,3rem)] font-bold tracking-tight text-primary"
          >
            {identity.name}
          </h1>

          <p className="mt-4 text-lg font-semibold text-primary">{identity.role}</p>
          <p className="mt-2 text-sm text-secondary">{identity.roleStack.join(' / ')}</p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
            {hero.subtext}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.target}
              data-testid="hero-request-resume-btn"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              {hero.primaryCta.label}
              <ArrowRight size={16} weight="bold" />
            </a>
            <a
              href={hero.secondaryCta.target}
              data-testid="hero-explore-work-btn"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-semibold text-primary transition hover:border-accent"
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
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-primary transition hover:border-accent"
            >
              <Icon name="githubLogo" size={15} weight="fill" />
              GitHub
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              data-testid="hero-linkedin-link"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-primary transition hover:border-accent"
            >
              <Icon name="linkedinLogo" size={15} weight="fill" />
              LinkedIn
            </a>
            <a
              href={`mailto:${identity.email}`}
              data-testid="hero-email-link"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-primary transition hover:border-accent"
            >
              <Icon name="envelopeSimple" size={15} weight="fill" />
              Email
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
