import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import blogPosts from '../data/blog-posts.json';
import { useLanguage } from '../i18n/LanguageContext';

const pageSize = 6;
const allArticles = 'All articles';
const topics = [
  allArticles,
  'Cambridge exams',
  'Teaching practice',
  'Workplace English',
  'English learning',
];

const artworkGradients = {
  'Cambridge A2': 'from-secondary via-[#2363a5] to-primary-dim',
  'Cambridge B1': 'from-primary via-primary-dim to-secondary',
  'Cambridge B2': 'from-[#173854] via-secondary to-primary-dim',
  'Teaching practice': 'from-primary-dim via-[#59438e] to-secondary',
  'Workplace English': 'from-secondary via-[#205486] to-primary',
  'English learning': 'from-[#20416b] via-secondary to-primary-dim',
};

const teacherResources = [
  {
    icon: 'edit_note',
    title: 'Lesson planning ideas',
    description: 'Practical teaching ideas and adaptable activities for more engaging English lessons.',
    action: 'Browse teaching articles',
    href: '#blogs',
  },
  {
    icon: 'sports_esports',
    title: 'Classroom activities',
    description: 'Use quick, interactive challenges to bring vocabulary and grammar practice into class.',
    action: 'Explore games',
    href: '#games',
  },
  {
    icon: 'school',
    title: 'Cambridge teaching guides',
    description: 'Find exam-focused ideas and strategies to help learners prepare with confidence.',
    action: 'Browse exam articles',
    href: '#blogs',
  },
];

const studentResources = [
  {
    icon: 'route',
    title: 'Choose a learning path',
    description: 'Explore practical courses for workplace English, conversation, and clearer writing.',
    action: 'Explore courses',
    href: '/courses',
  },
  {
    icon: 'workspace_premium',
    title: 'Cambridge exam practice',
    description: 'Build your skills with guides for Cambridge A2, B1, and B2 exam preparation.',
    action: 'Read exam guides',
    href: '#blogs',
  },
  {
    icon: 'sports_esports',
    title: 'Everyday English practice',
    description: 'Try short vocabulary and grammar games, then practise English in real situations.',
    action: 'Play a learning game',
    href: '#games',
  },
  {
    icon: 'support_agent',
    title: 'Find a teacher',
    description: 'Browse fictional teacher profiles and discover the support available in the demo.',
    action: 'Meet our teachers',
    href: '/teachers',
  },
];

const vocabularyQuestions = [
  {
    prompt: 'Choose the best word: The team made a ___ decision.',
    options: ['careful', 'carefully', 'care'],
    answer: 0,
  },
  {
    prompt: 'Which word means “to put off until later”?',
    options: ['delay', 'solve', 'select'],
    answer: 0,
  },
  {
    prompt: 'Choose the natural phrase: I ___ a meeting for Monday.',
    options: ['arranged', 'did', 'made'],
    answer: 0,
  },
];

const grammarQuestions = [
  {
    prompt: 'She ___ at this company since 2022.',
    options: ['works', 'has worked', 'worked'],
    answer: 1,
  },
  {
    prompt: 'If we ___ earlier, we would not have missed the train.',
    options: ['left', 'had left', 'would leave'],
    answer: 1,
  },
  {
    prompt: 'The report ___ before Friday.',
    options: ['must finish', 'must be finished', 'must finished'],
    answer: 1,
  },
];

function formatDate(date, locale) {
  const dateLocales = {
    en: 'en-GB',
    es: 'es-ES',
    ca: 'ca-ES',
    'es-CO': 'es-CO',
    'es-MX': 'es-MX',
  };
  return new Intl.DateTimeFormat(dateLocales[locale] ?? 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

function matchesTopic(post, topic) {
  if (topic === allArticles) return true;
  if (topic === 'Cambridge exams') return post.category.startsWith('Cambridge ');
  return post.category === topic;
}

function ArticleArtwork({ category, featured = false }) {
  const { t } = useLanguage();

  return (
    <div className={`relative isolate flex overflow-hidden rounded-2xl bg-gradient-to-br ${artworkGradients[category] ?? 'from-primary to-secondary'} ${featured ? 'min-h-64 p-8 sm:min-h-80 sm:p-10' : 'h-40 p-5'}`}>
      <span className="absolute -right-12 -top-16 -z-10 h-48 w-48 rounded-full border border-white/20" aria-hidden="true" />
      <span className="absolute -bottom-28 right-1/4 -z-10 h-56 w-56 rounded-full border border-white/15" aria-hidden="true" />
      <div className="flex flex-col justify-between text-white">
        <span className="material-symbols-outlined grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-3xl" aria-hidden="true">
          auto_stories
        </span>
        <p className={`${featured ? 'text-2xl sm:text-3xl' : 'text-xl'} max-w-sm font-headline font-extrabold leading-tight`}>
          {t(category === 'Teaching practice' ? 'Ideas for better lessons' : category.startsWith('Cambridge ') ? 'Build exam confidence' : 'Practical ideas for progress')}
        </p>
      </div>
      <span className="absolute bottom-5 right-5 rounded-full border border-white/25 bg-black/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white/85">
        {t(category)}
      </span>
    </div>
  );
}

function ResourceCard({ resource }) {
  const { t } = useLanguage();

  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-primary/10 bg-surface-container-low p-5 transition hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-lg">
      <span className="material-symbols-outlined grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-2xl text-primary" aria-hidden="true">
        {resource.icon}
      </span>
      <h3 className="mt-4 font-headline text-lg font-extrabold text-on-surface">{t(resource.title)}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-on-surface-variant">{t(resource.description)}</p>
      <Link to={resource.href} className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
        {t(resource.action)}
        <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
      </Link>
    </article>
  );
}

function QuickQuiz({ title, description, questions }) {
  const { t } = useLanguage();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const question = questions[questionIndex];

  function chooseAnswer(index) {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    if (index === question.answer) setScore((currentScore) => currentScore + 1);
  }

  function nextQuestion() {
    if (questionIndex === questions.length - 1) {
      setIsComplete(true);
      return;
    }
    setQuestionIndex((currentIndex) => currentIndex + 1);
    setSelectedAnswer(null);
  }

  function restart() {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsComplete(false);
  }

  return (
    <article className="flex min-w-0 flex-col rounded-3xl border border-primary/10 bg-surface-container-low p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="material-symbols-outlined grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-secondary/10 text-2xl text-secondary" aria-hidden="true">
          quiz
        </span>
        <div>
          <h3 className="font-headline text-xl font-extrabold text-on-surface">{t(title)}</h3>
          <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">{t(description)}</p>
        </div>
      </div>

      {isComplete ? (
        <div className="mt-6 rounded-2xl bg-surface p-5 text-center" role="status">
          <p className="font-bold text-primary">{t('Quiz complete')}</p>
          <p className="mt-2 text-lg font-extrabold text-on-surface">
            {t('You scored {score} out of {total}.', { score, total: questions.length })}
          </p>
          <button type="button" onClick={restart} className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 py-2.5 font-bold text-on-primary hover:bg-primary-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            {t('Play again')}
          </button>
        </div>
      ) : (
        <div className="mt-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            {t('Question {current} of {total}', { current: questionIndex + 1, total: questions.length })}
          </p>
          <p className="font-semibold leading-relaxed text-on-surface">{question.prompt}</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = selectedAnswer !== null && index === question.answer;
              const answerStyle = isCorrect
                ? 'border-emerald-500 bg-emerald-500/10 text-on-surface'
                : isSelected
                  ? 'border-error bg-error/10 text-on-surface'
                  : 'border-primary/10 bg-surface text-on-surface-variant hover:border-primary/30 hover:text-on-surface';

              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isSelected}
                  disabled={selectedAnswer !== null}
                  onClick={() => chooseAnswer(index)}
                  className={`min-h-11 rounded-xl border px-3 py-2 text-left text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default ${answerStyle}`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          <p className="mt-4 min-h-6 text-sm font-semibold text-on-surface-variant" aria-live="polite">
            {selectedAnswer === null
              ? t('Choose an answer to get instant feedback.')
              : selectedAnswer === question.answer
                ? t('Correct!')
                : t('Not quite. The correct answer is {answer}.', { answer: question.options[question.answer] })}
          </p>
          <button
            type="button"
            disabled={selectedAnswer === null}
            onClick={nextQuestion}
            className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-2.5 font-bold text-on-primary transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {questionIndex === questions.length - 1 ? t('See your score') : t('Next question')}
          </button>
        </div>
      )}
    </article>
  );
}

export default function Resources() {
  const { locale, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(allArticles);
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const featuredPost = blogPosts.find((post) => post.id === 'how-to-prepare-for-the-pet-b1-preliminary-a-complete-guide-to-passing-ca');
  const showFeatured = Boolean(featuredPost && category === allArticles && !query.trim());

  const filteredPosts = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();
    return blogPosts.filter((post) => {
      const matchesSearch = !searchTerm
        || [post.title, post.summary, post.author, post.category, t(post.category), t(post.title), t(post.summary)]
          .join(' ')
          .toLocaleLowerCase()
          .includes(searchTerm);
      return matchesSearch && matchesTopic(post, category);
    });
  }, [category, query, t]);

  const listedPosts = showFeatured
    ? filteredPosts.filter((post) => post.id !== featuredPost.id)
    : filteredPosts;
  const visiblePosts = listedPosts.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-20 pt-28 sm:pt-32">
      <header className="mb-8 rounded-[2rem] bg-gradient-to-br from-primary via-primary-dim to-secondary p-7 text-on-primary shadow-lg sm:p-11">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-on-primary/80">{t('Oxinity resource library')}</p>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">{t('Teach, learn, and play.')}</h1>
            <p className="mt-4 max-w-2xl leading-relaxed text-on-primary/90">
              {t('Find practical materials for the classroom, self-study, our latest blogs, and interactive English games.')}
            </p>
          </div>
          <p className="max-w-xs text-sm font-medium leading-relaxed text-on-primary/80 lg:text-right">
            {t('Choose a resource for your teaching or learning goals. Everything here is ready to explore.')}
          </p>
        </div>
      </header>

      <nav aria-label={t('Resource categories')} className="mb-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { id: 'teacher-resources', label: 'For teachers', icon: 'school' },
          { id: 'student-resources', label: 'For students', icon: 'person' },
          { id: 'blogs', label: 'Blogs', icon: 'article' },
          { id: 'games', label: 'Educational games', icon: 'sports_esports' },
        ].map((item) => (
          <a key={item.id} href={`#${item.id}`} className="flex min-h-14 items-center gap-2 rounded-2xl border border-primary/10 bg-surface-container-low px-3 py-3 text-sm font-bold text-on-surface transition hover:border-primary/30 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:justify-center sm:px-4">
            <span className="material-symbols-outlined shrink-0 text-xl text-primary" aria-hidden="true">{item.icon}</span>
            <span className="min-w-0 break-words leading-tight">{t(item.label)}</span>
          </a>
        ))}
      </nav>

      <section id="teacher-resources" className="mb-14 scroll-mt-28" aria-labelledby="teacher-resources-title">
        <div className="mb-6 max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">{t('For teachers')}</p>
          <h2 id="teacher-resources-title" className="mt-2 font-headline text-3xl font-extrabold text-on-surface">{t('Resources for teachers')}</h2>
          <p className="mt-3 leading-relaxed text-on-surface-variant">{t('Classroom ideas, learning tools, and activities to support your teaching.')}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teacherResources.map((resource) => <ResourceCard key={resource.title} resource={resource} />)}
        </div>
      </section>

      <section id="student-resources" className="mb-14 scroll-mt-28" aria-labelledby="student-resources-title">
        <div className="mb-6 max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-secondary">{t('For students')}</p>
          <h2 id="student-resources-title" className="mt-2 font-headline text-3xl font-extrabold text-on-surface">{t('Resources for students')}</h2>
          <p className="mt-3 leading-relaxed text-on-surface-variant">{t('Courses, exam practice, and everyday English activities for your learning goals.')}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {studentResources.map((resource) => <ResourceCard key={resource.title} resource={resource} />)}
        </div>
      </section>

      <section id="blogs" className="scroll-mt-28" aria-labelledby="blogs-title">
        <header className="mb-7 max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">{t('Blogs')}</p>
          <h2 id="blogs-title" className="mt-2 font-headline text-3xl font-extrabold text-on-surface">{t('Blogs and learning articles')}</h2>
          <p className="mt-3 leading-relaxed text-on-surface-variant">{t('Read practical insights from teachers and learners.')}</p>
        </header>

        <label className="mb-8 block max-w-2xl">
          <span className="sr-only">{t('Search articles')}</span>
          <span className="relative block">
            <span className="material-symbols-outlined pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" aria-hidden="true">search</span>
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setVisibleCount(pageSize);
              }}
              placeholder={t('Search articles, topics, or authors')}
              className="min-h-12 w-full rounded-xl border border-primary/10 bg-surface-container-lowest py-3 pl-12 pr-4 text-on-surface placeholder:text-on-surface-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            />
          </span>
        </label>

      <section className="mb-12" aria-label={t('Browse article topics')}>
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-headline text-lg font-extrabold text-on-surface">{t('Browse by topic')}</h2>
          <p className="text-sm text-on-surface-variant" aria-live="polite">
            {filteredPosts.length} {t(filteredPosts.length === 1 ? 'article' : 'articles')}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {topics.map((topic) => (
            <button
              key={topic}
              type="button"
              aria-pressed={category === topic}
              onClick={() => {
                setCategory(topic);
                setVisibleCount(pageSize);
              }}
              className={`min-h-10 rounded-full px-4 py-2 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                category === topic
                  ? 'bg-primary text-on-primary'
                  : 'border border-primary/10 bg-surface-container-low text-on-surface-variant hover:border-primary/30 hover:text-on-surface'
              }`}
            >
              {t(topic)}
            </button>
          ))}
        </div>
      </section>

      {showFeatured && (
        <section className="mb-14" aria-labelledby="featured-title">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="font-headline text-2xl font-extrabold text-on-surface">{t('Featured preview')}</h2>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">{t('Editor’s pick')}</span>
          </div>
          <article className="grid min-w-0 overflow-hidden rounded-3xl border border-primary/10 bg-surface-container-low p-4 shadow-sm md:grid-cols-[1.05fr_0.95fr] md:items-stretch md:gap-6 md:p-6">
            <ArticleArtwork category={featuredPost.category} featured />
            <div className="flex min-w-0 flex-col justify-center px-2 py-6 md:px-4 md:py-8">
              <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-primary">
                <span>{t(featuredPost.category)}</span>
                {featuredPost.date && <time dateTime={featuredPost.date}>{formatDate(featuredPost.date, locale)}</time>}
              </div>
              <h3 id="featured-title" className="font-headline text-2xl font-extrabold leading-tight text-on-surface sm:text-3xl">
                {t(featuredPost.title)}
              </h3>
              <p className="mt-4 line-clamp-4 leading-relaxed text-on-surface-variant">{t(featuredPost.summary)}</p>
              <p className="mt-6 border-t border-primary/10 pt-4 text-sm font-semibold text-on-surface">
                {t('By')} {featuredPost.author}
              </p>
            </div>
          </article>
        </section>
      )}

      <section aria-labelledby="articles-title">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 id="articles-title" className="font-headline text-2xl font-extrabold text-on-surface">
            {category === allArticles ? t('Latest articles') : t(category)}
          </h2>
          {showFeatured && <span className="text-sm text-on-surface-variant">{t('Article previews')}</span>}
        </div>

        {visiblePosts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {visiblePosts.map((post) => (
              <article key={post.id} className="group flex flex-col rounded-3xl border border-primary/10 bg-surface-container-low p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl sm:p-5">
                <ArticleArtwork category={post.category} />
                <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-on-surface-variant">
                    <span className="font-bold uppercase tracking-wider text-primary">{t(post.category)}</span>
                    {post.date && <time dateTime={post.date}>{formatDate(post.date, locale)}</time>}
                  </div>
                  <h3 className="line-clamp-3 font-headline text-xl font-extrabold leading-snug text-on-surface transition-colors group-hover:text-primary">
                    {t(post.title)}
                  </h3>
                  <p className="mt-3 line-clamp-4 flex-1 leading-relaxed text-on-surface-variant">{t(post.summary)}</p>
                  <p className="mt-5 border-t border-primary/10 pt-4 text-sm font-semibold text-on-surface">
                    {t('By')} {post.author}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl bg-surface-container-low p-8 text-center text-on-surface-variant">
            {t('No articles match “{query}”. Try another search or topic.', { query })}
          </p>
        )}

        {visiblePosts.length < listedPosts.length && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + pageSize)}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary px-7 py-3 font-bold text-on-primary transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {t('Show more articles')}
            </button>
          </div>
        )}
      </section>
      </section>

      <section id="games" className="mt-16 scroll-mt-28" aria-labelledby="games-title">
        <div className="mb-6 max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">{t('Educational games')}</p>
          <h2 id="games-title" className="mt-2 font-headline text-3xl font-extrabold text-on-surface">{t('Practice English by playing.')}</h2>
          <p className="mt-3 leading-relaxed text-on-surface-variant">{t('Short, self-contained games to build vocabulary and grammar skills.')}</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <QuickQuiz title="Vocabulary challenge" description="Choose words that fit the context." questions={vocabularyQuestions} />
          <QuickQuiz title="Grammar quick-check" description="Select the sentence that uses English accurately." questions={grammarQuestions} />
        </div>
      </section>
    </div>
  );
}
