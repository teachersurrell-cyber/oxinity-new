import React from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../useScrollReveal.js';
import { useLanguage } from '../i18n/LanguageContext';
import aroundTheWorldImage from '../assets/images/english-around-the-world.webp';
import teamLearningImage from '../assets/images/team-learning.webp';
import learningProcessImage from '../assets/images/learning-process.png';
import learningTogetherImage from '../assets/images/learning-together.webp';
import childrenLearningImage from '../assets/images/children-learning.webp';
import classroomChildrenImage from '../assets/images/classroom-children.webp';
import childStudyingImage from '../assets/images/child-studying-online.webp';
import onlineLessonImage from '../assets/images/online-lesson.webp';
import studentStudyingImage from '../assets/images/student-studying.webp';
import teamCelebrationImage from '../assets/images/team-celebration.webp';
import learningTogetherOnlineImage from '../assets/images/learning-together-online.webp';

function PhotoStory({ id, eyebrow, title, description, image, alt, imageFirst = false, contain = false }) {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:py-24" aria-labelledby={`${id}-title`}>
      <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
        <div className={`reveal overflow-hidden rounded-[2rem] ${imageFirst ? 'lg:order-2' : ''}`}>
          <img
            src={image}
            alt={t(alt)}
            loading="lazy"
            className={`aspect-[4/3] w-full ${contain ? 'bg-white object-contain p-8 sm:p-12' : 'object-cover'}`}
          />
        </div>
        <div className={`reveal max-w-xl ${imageFirst ? 'lg:order-1' : ''}`}>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">{t(eyebrow)}</p>
          <h2 id={`${id}-title`} className="font-headline text-3xl font-extrabold leading-tight tracking-tight text-on-surface sm:text-4xl">{t(title)}</h2>
          <p className="mt-5 text-base leading-relaxed text-on-surface-variant sm:text-lg">{t(description)}</p>
          <Link to="/courses" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 font-bold text-on-primary transition hover:-translate-y-0.5 hover:bg-primary-dim focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary">
            {t('Explore courses')} <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

const groupPhotos = [
  { image: teamLearningImage, alt: 'Colleagues working together around a laptop', title: 'Practice together' },
  { image: learningTogetherImage, alt: 'A diverse group of students together outdoors', title: 'Meet your community' },
  { image: teamCelebrationImage, alt: 'A team celebrating a successful collaboration', title: 'Celebrate progress' },
];

const childrenPhotos = [
  { image: childrenLearningImage, alt: 'Children smiling together while learning', title: 'Make learning joyful' },
  { image: classroomChildrenImage, alt: 'Children raising their hands in class', title: 'Find your voice' },
  { image: childStudyingImage, alt: 'A child studying online with a laptop', title: 'Learn from anywhere' },
  { image: onlineLessonImage, alt: 'A child taking an online lesson with a teacher', title: 'Learn with a real teacher' },
];

function PhotoCard({ image, alt, title }) {
  const { t } = useLanguage();

  return (
    <article className="reveal overflow-hidden rounded-3xl border border-primary/10 bg-surface-container-low">
      <img src={image} alt={t(alt)} loading="lazy" className="aspect-[4/3] w-full object-cover" />
      <h3 className="px-5 py-5 text-lg font-extrabold text-on-surface">{t(title)}</h3>
    </article>
  );
}

const Home = () => {
  const { t } = useLanguage();
  useScrollReveal();

  return (
    <div>
      <section className="relative isolate flex min-h-[36rem] items-center overflow-hidden bg-on-surface text-white lg:min-h-[42rem]">
        <img
          src={studentStudyingImage}
          alt={t('A student reading and studying at a library table')}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/10" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 sm:py-32">
          <div className="max-w-2xl">
            <p className="reveal mb-5 inline-flex rounded-full bg-primary px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-on-primary sm:text-sm">{t('Learn English with Oxinity')}</p>
            <h1 className="reveal mb-6 font-headline text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              {t('Learn English fast and with confidence.')}
            </h1>
            <p className="reveal delay mb-9 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {t('Build practical skills with interactive lessons, a plan that fits your goals, and support from real teachers.')}
            </p>
            <div className="reveal delay2 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Link to="/courses" className="inline-flex min-h-14 items-center justify-center rounded-full bg-primary px-8 py-4 text-base font-extrabold text-on-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-primary-dim focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white">
                {t('Explore courses')} <span className="ml-2" aria-hidden="true">→</span>
              </Link>
              <Link to="/teachers" className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/60 px-7 py-4 text-base font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white">
                {t('Meet our teachers')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PhotoStory
        id="world"
        eyebrow="Learn without borders"
        title="Expand your world with English."
        description="Build the confidence to connect with people, explore new places, and take your next step wherever you are."
        image={aroundTheWorldImage}
        alt="Two friends exploring a city together"
      />

      <PhotoStory
        id="method"
        eyebrow="A clear path forward"
        title="A learning plan that moves with you."
        description="Practice, get feedback, and keep building on what you know with a learning process designed to make progress clear."
        image={learningProcessImage}
        alt="A diagram showing the Oxinity learning process"
        imageFirst
        contain
      />

      <section className="bg-surface-container-low py-16 sm:py-20" aria-labelledby="together-title">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center reveal">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">{t('Learning is better together')}</p>
            <h2 id="together-title" className="font-headline text-3xl font-extrabold tracking-tight text-on-surface sm:text-4xl">{t('Good people make progress feel possible.')}</h2>
            <p className="mt-4 leading-relaxed text-on-surface-variant">{t('Learn with supportive teachers and a community that celebrates every step.')}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {groupPhotos.map((photo) => <PhotoCard key={photo.title} {...photo} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20" aria-labelledby="children-title">
        <div className="mx-auto mb-10 max-w-2xl text-center reveal">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">{t('For curious young learners')}</p>
          <h2 id="children-title" className="font-headline text-3xl font-extrabold tracking-tight text-on-surface sm:text-4xl">{t('Help them learn, grow, and find their voice.')}</h2>
          <p className="mt-4 leading-relaxed text-on-surface-variant">{t('Encouraging lessons and real teacher support help children build confidence as they learn.')}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {childrenPhotos.map((photo) => <PhotoCard key={photo.title} {...photo} />)}
        </div>
      </section>

      <PhotoStory
        id="online"
        eyebrow="Learn together, wherever you are"
        title="Real support makes learning personal."
        description="Meet with a teacher, get guidance that fits your goals, and keep making progress from wherever life takes you."
        image={learningTogetherOnlineImage}
        alt="Two learners working together on a laptop"
      />

      <section className="mx-6 mb-16 overflow-hidden rounded-[2rem] bg-surface-container-low sm:mx-auto sm:mb-24 sm:max-w-7xl sm:rounded-[2.5rem]" aria-labelledby="next-step-title">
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
