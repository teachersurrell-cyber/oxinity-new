import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { getClassroom } from '../shared/classrooms';

const learningPaths = [
  { title: 'English for Work', detail: 'Meetings, interviews, and workplace communication', progress: 35, icon: 'work' },
  { title: 'Conversation Practice', detail: 'Build fluency through useful everyday topics', progress: 60, icon: 'forum' },
];

const classroom = getClassroom('teens-t2');

export default function StudentPortal({ account }) {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-20 pt-28 sm:pt-32">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">{t('Student workspace · demo')}</p>
          <h1 className="mt-2 font-headline text-4xl font-extrabold tracking-tight text-on-surface sm:text-5xl">
            {t('Welcome back, {name}', { name: account.name })}
          </h1>
          <p className="mt-3 text-on-surface-variant">{t('Your learning dashboard with sample progress and activities.')}</p>
        </div>
        <Link to="/courses" className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 font-bold text-on-primary transition hover:bg-primary-dim">
          {t('Explore courses')}
        </Link>
      </div>

      <div className="mb-8 rounded-2xl border border-primary/10 bg-surface-container-low p-4 text-sm text-on-surface-variant">
        {t('This is a student-only prototype view. Progress, lessons, and schedule shown here are fictional examples.')}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <section className="rounded-3xl border border-primary/10 bg-surface-container-low p-6 sm:p-8" aria-labelledby="student-courses">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">{t('Your plan')}</p>
              <h2 id="student-courses" className="mt-2 font-headline text-2xl font-extrabold text-on-surface">{t('Learning paths')}</h2>
            </div>
            <span className="material-symbols-outlined text-3xl text-secondary" aria-hidden="true">route</span>
          </div>
          <div className="mt-6 space-y-4">
            {learningPaths.map((path) => (
              <article key={path.title} className="rounded-2xl border border-primary/10 bg-surface p-5">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-2xl text-primary" aria-hidden="true">{path.icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-headline text-lg font-extrabold text-on-surface">{t(path.title)}</h3>
                      <span className="text-sm font-bold text-on-surface-variant">{path.progress}%</span>
                    </div>
                    <p className="mt-1 text-sm text-on-surface-variant">{t(path.detail)}</p>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-container-high">
                      <div className="h-full rounded-full bg-gradient-to-r from-primary to-secondary" style={{ width: `${path.progress}%` }} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="space-y-6">
          <section className="rounded-3xl border border-primary/10 bg-surface-container-low p-6 sm:p-7" aria-labelledby="next-lesson">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">{t('Joinable class · demo')}</p>
            <h2 id="next-lesson" className="mt-2 font-headline text-xl font-extrabold text-on-surface">{t(classroom.title)}</h2>
            <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
              {t('Level {level} · {specialization}', { level: classroom.level, specialization: classroom.specialization })}
            </p>
            <p className="mt-4 rounded-xl bg-surface px-4 py-3 text-sm font-semibold text-on-surface">
              {t('{date} · {time}', { date: classroom.date, time: classroom.time })}
            </p>
            <Link
              to={`/classroom/${classroom.id}`}
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-on-primary transition hover:bg-primary-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">video_call</span>
              {t('Join online classroom')}
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-on-surface-variant">
              {t('A teacher and an AI student can join this live room.')}
            </p>
          </section>
          <section className="rounded-3xl border border-primary/10 bg-gradient-to-br from-primary/10 to-secondary/10 p-6 sm:p-7">
            <span className="material-symbols-outlined text-3xl text-primary" aria-hidden="true">support_agent</span>
            <h2 className="mt-3 font-headline text-xl font-extrabold text-on-surface">{t('Find a teacher')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">{t('Browse the fictional teacher directory used by this prototype.')}</p>
            <Link to="/teachers" className="mt-5 inline-flex font-bold text-primary hover:text-primary-dim">{t('Browse teachers')} <span className="ml-2" aria-hidden="true">→</span></Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
