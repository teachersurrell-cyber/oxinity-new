import React from 'react';
import { Link, useParams } from 'react-router-dom';
import courses from '../data/courses.json';
import { useLanguage } from '../i18n/LanguageContext';

const courseGradients = {
  'Business English': 'from-primary via-[#b90070] to-secondary',
  Conversation: 'from-secondary via-[#2363a5] to-primary-dim',
  Grammar: 'from-[#3455a6] via-primary-dim to-primary',
};

export default function CourseDetail() {
  const { t } = useLanguage();
  const { courseId } = useParams();
  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return (
      <section className="mx-auto max-w-3xl px-6 pb-20 pt-32 text-center">
        <h1 className="font-headline text-3xl font-extrabold text-on-surface">{t('Course not found')}</h1>
        <p className="mt-3 text-on-surface-variant">{t('Choose a course from the catalogue to see its details.')}</p>
        <Link to="/courses" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-primary px-6 py-3 font-bold text-on-primary">
          {t('Browse courses')}
        </Link>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 pb-20 pt-28 sm:pt-32">
      <nav aria-label={t('Breadcrumb')} className="mb-7 text-sm font-semibold text-on-surface-variant">
        <Link to="/courses" className="transition hover:text-primary">{t('Courses')}</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-on-surface">{t(course.title)}</span>
      </nav>
      <section className="overflow-hidden rounded-[2rem] border border-primary/10 bg-surface-container-low shadow-sm">
        <div className={`relative overflow-hidden bg-gradient-to-br ${courseGradients[course.category]} px-7 py-12 text-white sm:px-12 sm:py-16`}>
          <span className="absolute -right-16 -top-32 h-96 w-96 rounded-full border border-white/20" aria-hidden="true" />
          <span className="absolute -bottom-48 right-1/4 h-96 w-96 rounded-full border border-white/15" aria-hidden="true" />
          <div className="relative max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/75">{t(course.category)}</p>
            <h1 className="mt-4 font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">{t(course.title)}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{t(course.description)}</p>
          </div>
        </div>
        <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">{t('What you’ll practise')}</p>
            <h2 className="mt-2 font-headline text-2xl font-extrabold text-on-surface">{t('Build skills you can use')}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {course.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-3 rounded-xl border border-primary/10 bg-surface px-4 py-3 font-semibold text-on-surface">
                  <span className="material-symbols-outlined text-primary" aria-hidden="true">check_circle</span>
                  {t(skill)}
                </li>
              ))}
            </ul>
          </div>
          <aside className="rounded-2xl border border-primary/10 bg-surface px-6 py-5 lg:min-w-72">
            <p className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">{t('Recommended level')}</p>
            <p className="mt-2 text-lg font-extrabold text-on-surface">{t(course.level)}</p>
            <p className="mt-5 leading-relaxed text-on-surface-variant">{t('Learn with support from a teacher matched to your goals.')}</p>
            <Link
              to={`/teachers?search=${encodeURIComponent(course.teacherSearch)}`}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-on-primary transition hover:bg-primary-dim focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {t('Find a teacher')} <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
