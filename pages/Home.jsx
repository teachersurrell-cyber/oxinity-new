import React from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../useScrollReveal.js';
import { useLanguage } from '../i18n/LanguageContext';

const features = [
  {
    number: '01',
    title: 'A path that fits you',
    description: 'Build skills at your pace with lessons shaped around your goals.',
  },
  {
    number: '02',
    title: 'Learn by doing',
    description: 'Practice with interactive activities that make progress feel tangible.',
  },
  {
    number: '03',
    title: 'Teachers who get you',
    description: 'Get real guidance and encouragement from experienced educators.',
  },
];

function LessonPreview() {
  const { t } = useLanguage();

  return (
    <div className="relative mx-auto w-full max-w-lg reveal delay" aria-label={t('Preview of an Oxinity lesson')}>
      <div className="absolute -inset-5 rounded-[2rem] bg-white/10 blur-2xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-3xl border border-white/30 bg-surface-container-lowest p-5 text-on-surface shadow-2xl sm:p-7">
        <div className="mb-7 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{t('Today’s lesson')}</p>
            <p className="mt-1 text-sm text-on-surface-variant">{t('English')} · 12 min</p>
          </div>
          <span className="rounded-full bg-secondary-container px-3 py-1 text-xs font-bold text-on-secondary-container">{t('A2 level')}</span>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/5 p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="material-symbols-outlined grid h-10 w-10 place-items-center rounded-xl bg-primary text-lg text-on-primary" aria-hidden="true">forum</span>
            <div>
              <p className="text-sm font-bold">{t('Everyday conversations')}</p>
              <p className="text-xs text-on-surface-variant">{t('Build confidence, one phrase at a time')}</p>
            </div>
          </div>
          <p className="text-sm font-medium text-on-surface-variant">{t('Choose the best reply:')}</p>
          <p className="mt-2 text-xl font-extrabold leading-snug sm:text-2xl">“Would you like a cup of tea?”</p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm font-semibold">
            <div className="rounded-xl border border-primary/20 bg-surface-container-lowest px-4 py-3">Yes, please!</div>
            <div className="rounded-xl border border-black/5 bg-surface-container-lowest/70 px-4 py-3 text-on-surface-variant">I like tea yesterday.</div>
          </div>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-container-high">
            <div className="h-full w-2/5 rounded-full bg-primary" />
          </div>
          <span className="text-xs font-semibold text-on-surface-variant">2 of 5</span>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-3 rounded-2xl border border-white/60 bg-surface-container-lowest px-4 py-3 shadow-xl sm:-left-7" aria-hidden="true">
        <p className="text-xs font-semibold text-on-surface-variant">{t('Your learning streak')}</p>
        <p className="mt-0.5 flex items-center gap-1 text-sm font-extrabold text-primary">
          <span className="material-symbols-outlined text-base" aria-hidden="true">local_fire_department</span>
          {t('4 days in a row')}
        </p>
      </div>
    </div>
  );
}

const Home = () => {
  const { t } = useLanguage();
  useScrollReveal();

  return (
    <div>
      <section className="relative isolate overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-primary via-primary-dim to-secondary px-6 pb-24 pt-28 text-on-primary sm:rounded-b-[3rem] sm:pb-28 sm:pt-32 lg:pb-32 lg:pt-24">
        <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full border border-white/10" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-56 left-1/4 h-[32rem] w-[32rem] rounded-full border border-white/10" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-2xl text-center lg:text-left">
            <p className="reveal mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white/90 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#a8f0cf]" aria-hidden="true" /> {t('Learning made personal')}
            </p>
            <h1 className="reveal mb-6 font-headline text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              {t('Make learning feel like')} <span className="text-white/75">{t('your thing.')}</span>
            </h1>
            <p className="reveal delay mx-auto mb-9 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg lg:mx-0">
              {t('Build skills with interactive lessons, a plan that fits your goals, and support from real teachers.')}
            </p>
            <div className="reveal delay2 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
              <Link to="/courses" className="inline-flex min-h-14 items-center justify-center rounded-full bg-white px-8 py-4 text-base font-extrabold text-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-white/90 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white">
                {t('Explore courses')} <span className="ml-2" aria-hidden="true">→</span>
              </Link>
              <Link to="/teachers" className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/35 px-7 py-4 text-base font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white">
                {t('Meet our teachers')}
              </Link>
            </div>
            <p className="reveal delay2 mt-5 text-sm text-white/70">{t('Explore at your own pace. Find the right next step for you.')}</p>
          </div>
          <LessonPreview />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:py-28" aria-labelledby="features-title">
        <div className="mx-auto mb-12 max-w-2xl text-center reveal">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">{t('A better way forward')}</p>
          <h2 id="features-title" className="font-headline text-3xl font-extrabold tracking-tight text-on-surface sm:text-4xl">{t('Progress that works for you')}</h2>
          <p className="mt-4 text-base leading-relaxed text-on-surface-variant">{t('Small, focused steps make it easier to build a learning habit that lasts.')}</p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {features.map((feature, index) => (
            <article key={feature.number} className={`reveal ${index === 1 ? 'delay' : ''} ${index === 2 ? 'delay2' : ''} rounded-3xl border border-primary/10 bg-surface-container-low p-7 sm:p-8`}>
              <p className="mb-8 text-sm font-extrabold tracking-widest text-primary/70">{feature.number}</p>
              <h3 className="mb-3 text-xl font-extrabold text-on-surface">{t(feature.title)}</h3>
              <p className="leading-relaxed text-on-surface-variant">{t(feature.description)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-6 mb-20 overflow-hidden rounded-[2rem] bg-surface-container-low sm:mx-auto sm:mb-24 sm:max-w-7xl sm:rounded-[2.5rem]" aria-labelledby="next-step-title">
        <div className="grid items-center gap-8 px-7 py-10 sm:px-12 sm:py-14 lg:grid-cols-[1fr_auto] lg:px-16">
          <div className="reveal max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">{t('Your next step starts here')}</p>
            <h2 id="next-step-title" className="font-headline text-3xl font-extrabold leading-tight tracking-tight text-on-surface sm:text-4xl">{t('Find a course that fits your goals.')}</h2>
            <p className="mt-4 leading-relaxed text-on-surface-variant">{t('Browse the available courses and discover a practical way to keep moving forward.')}</p>
          </div>
          <Link to="/courses" className="reveal delay inline-flex min-h-14 items-center justify-center rounded-full bg-primary px-7 py-4 font-bold text-on-primary transition hover:-translate-y-0.5 hover:bg-primary-dim focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary">{t('Browse courses')} <span className="ml-2" aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
