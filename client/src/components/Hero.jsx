import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowDown, Icon } from './icons.jsx';
import { ParticleField } from './ParticleField.jsx';
import { hero, identity, identityRecord, images } from '../data/content.js';

const EASE = [0.16, 1, 0.3, 1];

/**
 * One line of the headline, revealed from behind a mask.
 *
 * Driven by a CSS keyframe (.mask-line in index.css) rather than a JS
 * animation. The library-driven version using a string-percentage transform
 * left this frozen at translateY(110%), which rendered the H1 invisible.
 * The delay is passed through as a CSS custom property.
 */
function MaskedLine({ children, delay }) {
  return (
    <span className="mask-line" style={{ '--line-delay': `${delay}s` }}>
      <span style={{ animationDelay: `${delay}s` }}>{children}</span>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100dvh] items-center overflow-hidden pt-24"
    >
      {/* Real photography as the base layer, dimmed so type stays dominant. */}
      <div className="absolute inset-0 -z-20">
        <img
          src={images.hero}
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover opacity-[0.12]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
      </div>

      {/* The identity is presented as a record with a file name and a real
          status. It is not a shell prompt: nothing here pretends a command
          was typed. (variance 8, no centred hero) */}
      <div className="container-page relative grid grid-cols-1 items-center gap-12 pb-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7 xl:col-span-6">
          <motion.div
            {...rise(0.06)}
            className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-b border-line pb-3"
          >
            <span className="font-mono text-[11px] tracking-[0.14em] text-accent">
              {identityRecord.file}
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] text-verified">
              {identityRecord.status}
            </span>
          </motion.div>

          <motion.div
            {...rise(0.08)}
            className="mt-7 inline-flex items-center gap-2 rounded-pill border border-accent-40 bg-accent-12 px-3 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-[0.16em] text-accent">
              {hero.availability}
            </span>
          </motion.div>

          <motion.p
            {...rise(0.1)}
            className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.div
            {...rise(0.12)}
            className="mt-2 font-display text-lg font-bold tracking-tight text-primary"
          >
            <span className="greeting-rotor" aria-hidden="true">
              {hero.greetings.map((greeting) => (
                <span key={greeting}>{greeting}</span>
              ))}
            </span>
          </motion.div>

          <h1
            data-testid="hero-headline"
            className="mt-5 font-display text-[clamp(1.75rem,9vw,3rem)] font-extrabold leading-none tracking-tighter text-primary lg:text-[clamp(3.25rem,4.6vw,3.75rem)]"
          >
            {hero.headlineLines.map((line, i) => (
              <MaskedLine key={line} delay={0.18 + i * 0.11}>
                {line}
              </MaskedLine>
            ))}
          </h1>

          <motion.p
            {...rise(0.42)}
            className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1"
          >
            <span className="text-lg font-semibold tracking-tight text-primary">
              {identity.role}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {identity.roleStack.join(' / ')}
            </span>
          </motion.p>

          <motion.p
            {...rise(0.5)}
            className="mt-7 max-w-[46ch] text-base leading-relaxed text-secondary sm:text-lg"
          >
            {hero.subtext}
          </motion.p>

          <motion.div {...rise(0.62)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.target}
              data-testid="hero-request-resume-btn"
              className="inline-flex items-center gap-2 rounded-pill bg-accent px-6 py-3 text-sm font-bold text-ink transition-transform duration-200 hover:brightness-110 active:translate-y-[1px]"
            >
              {hero.primaryCta.label}
              <ArrowRight size={16} weight="bold" />
            </a>
            <a
              href={hero.secondaryCta.target}
              data-testid="hero-explore-work-btn"
              className="inline-flex items-center gap-2 rounded-pill border border-line-strong px-6 py-3 text-sm font-semibold text-primary transition-colors duration-200 hover:border-accent-40 hover:bg-accent-12 active:translate-y-[1px]"
            >
              {hero.secondaryCta.label}
              <ArrowDown size={16} weight="bold" />
            </a>
          </motion.div>

          {/*
            The three links a recruiter actually presses, where the location and
            the bare email address used to be. A location is not a link and an
            unstyled email is a chore to copy, and both were taking the space
            the way to reach the work should take.
          */}
          <motion.p {...rise(0.74)} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={identity.github}
              target="_blank"
              rel="noreferrer noopener"
              data-testid="hero-github-link"
              className="inline-flex items-center gap-2 rounded-pill border border-line-strong px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-accent-40 hover:bg-accent-12 active:translate-y-[1px]"
            >
              <Icon name="githubLogo" size={15} weight="fill" />
              GitHub
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              data-testid="hero-linkedin-link"
              className="inline-flex items-center gap-2 rounded-pill border border-line-strong px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-accent-40 hover:bg-accent-12 active:translate-y-[1px]"
            >
              <Icon name="linkedinLogo" size={15} weight="fill" />
              LinkedIn
            </a>
            <a
              href={`mailto:${identity.email}`}
              data-testid="hero-email-link"
              className="inline-flex items-center gap-2 rounded-pill border border-line-strong px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-accent-40 hover:bg-accent-12 active:translate-y-[1px]"
            >
              <Icon name="envelopeSimple" size={15} weight="fill" />
              Email
            </a>
          </motion.p>
        </div>

        <div className="relative hidden lg:col-span-5 lg:block xl:col-span-6">
          <ParticleField className="h-[540px] w-full" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-ink/80" />
          <motion.div
            {...rise(0.3)}
            className="absolute bottom-6 left-0 right-8 rounded-surface border border-line bg-surface/95 p-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Record fields</p>
            <dl className="mt-4 space-y-2.5">
              {identityRecord.fields.map((field) => (
                <div key={field.key} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <dt className="font-mono text-[11px] text-muted">{field.key}</dt>
                  <dd className="text-sm font-medium text-primary">{field.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Public files
            </p>
            <ul className="mt-3 space-y-2">
              {identityRecord.manifest.map((item) => (
                <li key={item.path} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="font-mono text-[11px] text-accent">{item.path}</span>
                  <span className="text-xs text-secondary">{item.note}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
