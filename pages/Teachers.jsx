import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import teachers from '../data/teachers.json';
import { useLanguage } from '../i18n/LanguageContext';

const pageSize = 12;

const portraitPalettes = [
  { backdrop: '#f6dce9', accent: '#e9a9ca', skin: '#bd7957', hair: '#382b35', clothing: '#9b3d82' },
  { backdrop: '#dcecf4', accent: '#a8d1df', skin: '#f0c49f', hair: '#65442e', clothing: '#247ca0' },
  { backdrop: '#e9e1f7', accent: '#c5b4e8', skin: '#986449', hair: '#28212d', clothing: '#6849a5' },
  { backdrop: '#e5f0df', accent: '#b7d6a5', skin: '#e5b38c', hair: '#75422e', clothing: '#4d8c65' },
  { backdrop: '#f5e8d4', accent: '#e6c594', skin: '#704b3b', hair: '#30231f', clothing: '#c36c43' },
  { backdrop: '#e2e8f4', accent: '#b6c4df', skin: '#f0c5ad', hair: '#a36035', clothing: '#4d69a1' },
];

function TeacherPortrait({ teacher }) {
  const { t } = useLanguage();
  const paletteIndex = (Number(teacher.id.slice(-3)) - 1) % portraitPalettes.length;
  const palette = portraitPalettes[paletteIndex];
  const titleId = `portrait-title-${teacher.id}`;

  return (
    <div className="relative -mx-6 -mt-6 mb-5 h-44 overflow-hidden rounded-t-3xl bg-surface-container-high">
      <svg viewBox="0 0 360 176" className="h-full w-full" role="img" aria-labelledby={titleId}>
        <title id={titleId}>{t('Fictional illustrated portrait of {name}', { name: teacher.name })}</title>
        <rect width="360" height="176" fill={palette.backdrop} />
        <circle cx="180" cy="90" r="103" fill={palette.accent} opacity="0.55" />
        <circle cx="300" cy="30" r="36" fill="#ffffff" opacity="0.3" />
        <path d="M102 176c8-39 37-58 78-58s70 19 78 58H102Z" fill={palette.clothing} />
        <path d="M164 109h32v29h-32z" fill={palette.skin} />
        <path d="M137 83c-8-35 3-66 30-73 33-9 62 9 59 44l-5 36-15-12-5-29c-15 12-37 18-61 16l-3 25-11-7z" fill={palette.hair} />
        <ellipse cx="180" cy="77" rx="33" ry="40" fill={palette.skin} />
        <path d="M148 67c8-4 18-12 25-21 12 11 25 17 43 18l6 18-1-30c-2-26-21-41-43-39-22 2-36 19-33 47l3 19z" fill={palette.hair} />
        <path d="M166 78h2m24 0h2" stroke="#382b35" strokeWidth="4" strokeLinecap="round" />
        <path d="M173 96c5 4 10 4 15 0" fill="none" stroke="#824f45" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M180 80v9" fill="none" stroke="#a36d58" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

const Teachers = () => {
  const { t, translateTeacherBio } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') ?? '';
  const [query, setQuery] = useState(initialSearch);
  const [visibleCount, setVisibleCount] = useState(pageSize);

  useEffect(() => {
    setQuery(initialSearch);
    setVisibleCount(pageSize);
  }, [initialSearch]);

  const filteredTeachers = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();
    if (!searchTerm) return teachers;

    return teachers.filter((teacher) =>
      [
        teacher.name,
        teacher.email,
        teacher.specialty,
        teacher.languages.join(' '),
        teacher.location,
        teacher.availability,
        t(teacher.specialty),
        teacher.languages.map((language) => t(language)).join(' '),
        t(teacher.location),
        t(teacher.availability),
      ]
        .join(' ')
        .toLocaleLowerCase()
        .includes(searchTerm),
    );
  }, [query, t]);

  const visibleTeachers = filteredTeachers.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-20 pt-28 sm:pt-32">
      <header className="mb-12 rounded-[2rem] bg-gradient-to-br from-primary via-primary-dim to-secondary p-8 text-center text-on-primary shadow-lg sm:p-12">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em]">{t('Test directory')}</p>
        <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">{t('Meet Our Expert Teachers')}</h1>
        <p className="mx-auto mt-4 max-w-2xl leading-relaxed">
          {t('Browse a directory of 100 clearly marked fictional teacher profiles for testing.')}
        </p>
        <label className="mx-auto mt-8 block max-w-xl text-left">
          <span className="sr-only">{t('Search teachers')}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setVisibleCount(pageSize);
            }}
            placeholder={t('Search by name, specialty, language, or location')}
            className="min-h-12 w-full rounded-xl border-0 bg-surface-container-lowest px-4 py-3 text-on-surface placeholder:text-on-surface-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          />
        </label>
      </header>

      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="font-headline text-2xl font-extrabold text-on-surface">{t('Teacher directory')}</h2>
        <p className="text-sm font-medium text-on-surface-variant" aria-live="polite">
          {filteredTeachers.length} {t(filteredTeachers.length === 1 ? 'profile' : 'profiles')}
        </p>
      </div>

      {visibleTeachers.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleTeachers.map((teacher) => (
            <article key={teacher.id} className="flex flex-col rounded-3xl border border-primary/10 bg-surface-container-low p-6 transition-colors duration-300">
              <TeacherPortrait teacher={teacher} />
              <div className="mb-5 flex items-center gap-4">
                <div className="min-w-0">
                  <p className="font-headline text-lg font-extrabold text-on-surface">{teacher.name}</p>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">{t(teacher.specialty)}</p>
                </div>
              </div>
              <span className="mb-3 w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{t('Fictional test profile')}</span>
              <p className="mb-5 flex-1 leading-relaxed text-on-surface-variant">{translateTeacherBio(teacher.bio)}</p>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-primary/10 pt-4 text-sm">
                <div>
                  <dt className="font-semibold text-on-surface-variant">{t('Languages')}</dt>
                  <dd className="mt-1 text-on-surface">{teacher.languages.map((language) => t(language)).join(', ')}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-on-surface-variant">{t('Location')}</dt>
                  <dd className="mt-1 text-on-surface">{t(teacher.location)}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-on-surface-variant">{t('Rate')}</dt>
                  <dd className="mt-1 text-on-surface">{t('{amount}/hour', { amount: `$${teacher.hourlyRate}` })}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-on-surface-variant">{t('Availability')}</dt>
                  <dd className="mt-1 text-on-surface">{t(teacher.availability)}</dd>
                </div>
              </dl>
              <p className="mt-4 break-all text-xs text-on-surface-variant">{teacher.email}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl bg-surface-container-low p-8 text-center text-on-surface-variant">
          {t('No teachers match “{query}”. Try another search.', { query })}
        </p>
      )}

      {visibleTeachers.length < filteredTeachers.length && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((count) => count + pageSize)}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary px-7 py-3 font-bold text-on-primary transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            {t('Show more teachers')}
          </button>
        </div>
      )}
    </div>
  );
};

export default Teachers;
