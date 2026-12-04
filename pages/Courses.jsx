import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import courses from '../data/courses.json';
import { useLanguage } from '../i18n/LanguageContext';

const categories = ['All courses', 'Business English', 'Conversation', 'Grammar'];

const courseGradients = {
  'Business English': 'from-primary via-[#b90070] to-secondary',
  Conversation: 'from-secondary via-[#2363a5] to-primary-dim',
  Grammar: 'from-[#3455a6] via-primary-dim to-primary',
};

export default function Courses() {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(categories[0]);

  const filteredCourses = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();
    return courses.filter((course) => {
      const matchesCategory = category === categories[0] || course.category === category;
      const matchesSearch = !searchTerm
        || [course.title, course.category, course.level, course.description, ...course.skills,
          t(course.title), t(course.category), t(course.level), t(course.description), ...course.skills.map((skill) => t(skill))]
          .join(' ')
          .toLocaleLowerCase()
          .includes(searchTerm);
      return matchesCategory && matchesSearch;
    });
  }, [category, query, t]);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-20 pt-28 sm:pt-32">
      <header className="mb-12 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">{t('Course catalogue')}</p>
          <h1 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface sm:text-5xl">{t('Choose a course that moves you forward.')}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
            {t('Find a practical path for work, conversation, or clearer writing, then meet a teacher who can help.')}
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-surface-container-low px-5 py-4 lg:min-w-56">
          <p className="text-2xl font-extrabold text-on-surface">{courses.length} {t('pathways')}</p>
          <p className="mt-1 text-sm text-on-surface-variant">{t('Teacher support available')}</p>
        </div>
      </header>

      <section aria-label={t('Find a course')} className="mb-8 rounded-3xl border border-primary/10 bg-surface-container-low p-5 sm:p-6">
        <label className="block max-w-xl">
          <span className="sr-only">{t('Search courses')}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('Search courses or skills')}
            className="min-h-12 w-full rounded-xl border border-primary/10 bg-surface-container-lowest px-4 py-3 text-on-surface placeholder:text-on-surface-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </label>
        <div className="mt-5 flex flex-wrap gap-2" aria-label={t('Course categories')}>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`min-h-10 rounded-full px-4 py-2 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                category === item
                  ? 'bg-primary text-on-primary'
                  : 'border border-primary/10 bg-surface text-on-surface-variant hover:border-primary/30 hover:text-on-surface'
              }`}
            >
              {t(item)}
            </button>
          ))}
        </div>
      </section>

      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="font-headline text-2xl font-extrabold text-on-surface">{t('Explore learning paths')}</h2>
        <p className="text-sm font-medium text-on-surface-variant" aria-live="polite">
          {filteredCourses.length} {t(filteredCourses.length === 1 ? 'course' : 'courses')}
        </p>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => (
            <article key={course.id} className="group flex flex-col rounded-3xl border border-primary/10 bg-surface-container-low p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl sm:p-5">
              <div className={`relative mb-6 flex min-h-48 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${courseGradients[course.category]} p-6 text-white`}>
                <span className="absolute -right-10 -top-14 h-44 w-44 rounded-full border border-white/20" aria-hidden="true" />
                <span className="absolute -bottom-20 right-12 h-48 w-48 rounded-full border border-white/15" aria-hidden="true" />
                <span className="material-symbols-outlined relative grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-3xl" aria-hidden="true">{course.icon}</span>
                <div className="relative">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">{t(course.category)}</p>
                  <p className="mt-2 max-w-xs font-headline text-2xl font-extrabold leading-tight">{t(course.visualLabel)}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col px-2 pb-2">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{t(course.level)}</span>
                  <span className="text-xs font-semibold text-on-surface-variant">{t('Teacher-supported')}</span>
                </div>
                <h3 className="font-headline text-2xl font-extrabold leading-snug text-on-surface">{t(course.title)}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-on-surface-variant">{t(course.description)}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {course.skills.map((skill) => (
                    <span key={skill} className="rounded-lg border border-primary/10 px-2.5 py-1.5 text-xs font-semibold text-on-surface-variant">{t(skill)}</span>
                  ))}
                </div>
                <Link
                  to={`/courses/${course.id}`}
                  className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-on-primary transition hover:bg-primary-dim focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  {t('Explore course')} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl bg-surface-container-low p-8 text-center text-on-surface-variant">
          {t('No courses match “{query}”. Try a different search or category.', { query })}
        </p>
      )}
    </div>
  );
}
