import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  LiveKitRoom,
  RoomAudioRenderer,
  VideoConference,
  useParticipants,
} from '@livekit/components-react';
import '@livekit/components-styles';
import { getClassroom } from '../shared/classrooms';
import { useLanguage } from '../i18n/LanguageContext';

const agentIdentity = 'oxinity-ai-student';
const tokenEndpoint = import.meta.env.VITE_CLASSROOM_TOKEN_URL || '/api/livekit/token';

function formatRequestError(status, body) {
  if (typeof body?.error === 'string') return body.error;
  return `The classroom token service returned HTTP ${status}.`;
}

function RoomRoster({ participantName }) {
  const { t } = useLanguage();
  const participants = useParticipants();
  const agentConnected = participants.some((participant) => participant.identity === agentIdentity);

  return (
    <section aria-labelledby="room-roster-heading" className="rounded-2xl border border-on-surface/10 bg-surface p-5">
      <h2 id="room-roster-heading" className="font-headline text-lg font-extrabold text-on-surface">
        {t('In this classroom')}
      </h2>
      <ul className="mt-4 space-y-3">
        {participants.map((participant) => {
          const isAgent = participant.identity === agentIdentity;
          return (
            <li key={participant.identity} className="flex items-center justify-between gap-3 text-sm">
              <span className="min-w-0 truncate font-semibold text-on-surface">
                {isAgent ? t('Oxinity AI student') : participant.name || participant.identity || participantName}
              </span>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${isAgent ? 'bg-secondary/15 text-secondary' : 'bg-primary/10 text-primary'}`}>
                {isAgent ? t('AI participant') : t('In room')}
              </span>
            </li>
          );
        })}
      </ul>
      {!agentConnected && (
        <p className="mt-4 rounded-xl bg-surface-container-low p-3 text-xs leading-relaxed text-on-surface-variant">
          {t('Waiting for the deployed AI-student agent to join this room.')}
        </p>
      )}
    </section>
  );
}

function LessonMaterials({ classroom }) {
  const { t } = useLanguage();
  const [selectedLesson, setSelectedLesson] = useState(classroom.lessons[2]);

  return (
    <section className="rounded-2xl border border-on-surface/10 bg-surface p-5 sm:p-6" aria-labelledby="lesson-materials-heading">
      <p className="text-xs font-bold uppercase tracking-wider text-primary">{t('Lesson materials')}</p>
      <h2 id="lesson-materials-heading" className="mt-2 font-headline text-xl font-extrabold text-on-surface">
        {t('Practice topics')}
      </h2>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label={t('Class topics')}>
        {classroom.lessons.filter((lesson) => !lesson.type).map((lesson, index) => (
          <button
            key={lesson.title}
            id={`room-lesson-${index}-tab`}
            type="button"
            role="tab"
            aria-selected={selectedLesson.title === lesson.title}
            onClick={() => setSelectedLesson(lesson)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              selectedLesson.title === lesson.title ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {t(lesson.title)}
          </button>
        ))}
      </div>
      <div role="tabpanel" aria-labelledby={`room-lesson-${classroom.lessons.filter((lesson) => !lesson.type).findIndex((lesson) => lesson.title === selectedLesson.title)}-tab`} className="mt-3 rounded-xl bg-surface-container-low p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-primary">{t(selectedLesson.category)}</p>
        <p className="mt-1 font-bold text-on-surface">{t(selectedLesson.title)}</p>
        <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
          {t('The AI student can practice this topic when the teacher starts speaking.')}
        </p>
      </div>
    </section>
  );
}

export default function Classroom({ account }) {
  const { t } = useLanguage();
  const { classId } = useParams();
  const classroom = getClassroom(classId);
  const [credentials, setCredentials] = useState(null);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState('');

  if (!classroom) {
    return (
      <div className="mx-auto max-w-3xl px-6 pb-20 pt-32">
        <h1 className="font-headline text-3xl font-extrabold text-on-surface">{t('Classroom not found')}</h1>
        <Link to="/" className="mt-4 inline-flex font-bold text-primary hover:text-primary-dim">{t('Return home')}</Link>
      </div>
    );
  }

  const portalPath = account.role === 'teacher'
    ? '/teacher-portal?section=classes&page=timetable'
    : '/student-portal';

  async function joinClassroom() {
    setJoining(true);
    setError('');

    try {
      const identity = account.role === 'teacher' ? account.teacherId : 'student-demo';
      const response = await fetch(tokenEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          classId: classroom.id,
          role: account.role,
          identity,
          name: account.name,
        }),
      });
      const body = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(formatRequestError(response.status, body));
      }
      if (typeof body?.serverUrl !== 'string' || typeof body?.participantToken !== 'string') {
        throw new Error('The classroom token service returned an invalid response.');
      }

      setCredentials({ serverUrl: body.serverUrl, token: body.participantToken });
    } catch (joinError) {
      setError(joinError instanceof Error ? joinError.message : 'Could not join the classroom.');
    } finally {
      setJoining(false);
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">{t('Live online classroom · demo')}</p>
          <h1 className="mt-2 font-headline text-3xl font-extrabold text-on-surface sm:text-4xl">{t(classroom.title)}</h1>
          <p className="mt-2 text-on-surface-variant">
            {t('Level {level} · {specialization} · {date} · {time}', {
              level: classroom.level,
              specialization: classroom.specialization,
              date: classroom.date,
              time: classroom.time,
            })}
          </p>
        </div>
        <Link to={portalPath} className="inline-flex min-h-10 items-center rounded-full border border-on-surface/15 px-4 py-2 text-sm font-bold text-on-surface hover:bg-surface-container-low">
          {t('Back to portal')}
        </Link>
      </div>

      <div className="mb-6 grid gap-3 rounded-2xl border border-primary/10 bg-surface-container-low p-4 text-sm sm:grid-cols-3">
        <p><span className="font-bold text-on-surface">{t('Date & time')}:</span> <span className="text-on-surface-variant">{t('{date} · {time}', { date: classroom.date, time: classroom.time })}</span></p>
        <p><span className="font-bold text-on-surface">{t('Location')}:</span> <span className="text-on-surface-variant">{t(classroom.location)}</span></p>
        <p><span className="font-bold text-on-surface">{t('Specialization')}:</span> <span className="text-on-surface-variant">{t(classroom.specialization)}</span></p>
      </div>

      {!credentials ? (
        <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-3xl border border-on-surface/10 bg-surface p-6 sm:p-8">
            <span className="material-symbols-outlined text-4xl text-primary" aria-hidden="true">video_call</span>
            <h2 className="mt-3 font-headline text-2xl font-extrabold text-on-surface">{t('Join the live room')}</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-on-surface-variant">
              {t('Connect your microphone and camera to meet in the same LiveKit room. The AI student joins as a separate voice participant when its agent is deployed.')}
            </p>
            <p className="mt-4 text-sm text-on-surface-variant">
              {t('Your browser will ask for microphone and camera permission after you join.')}
            </p>
            {error && <p role="alert" className="mt-5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-semibold text-red-800">{t(error)}</p>}
            <button
              type="button"
              onClick={joinClassroom}
              disabled={joining}
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-on-primary transition hover:bg-primary-dim disabled:cursor-wait disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">meeting_room</span>
              {joining ? t('Connecting…') : t('Join live class')}
            </button>
          </div>
          <LessonMaterials classroom={classroom} />
        </section>
      ) : (
        <div data-lk-theme="default">
          <LiveKitRoom
            token={credentials.token}
            serverUrl={credentials.serverUrl}
            connect
            audio
            video
            onDisconnected={() => setCredentials(null)}
            onError={(roomError) => setError(roomError.message)}
            className="min-h-[560px]"
          >
            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
              <div className="min-h-[560px] overflow-hidden rounded-2xl border border-on-surface/10 bg-black">
                <VideoConference />
              </div>
              <aside className="space-y-5">
                <RoomRoster participantName={account.name} />
                <LessonMaterials classroom={classroom} />
                <button
                  type="button"
                  onClick={() => setCredentials(null)}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-on-surface/15 px-5 py-2.5 text-sm font-bold text-on-surface hover:bg-surface-container-low"
                >
                  {t('Leave class')}
                </button>
              </aside>
            </div>
            <RoomAudioRenderer />
          </LiveKitRoom>
          {error && <p role="alert" className="mt-4 rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-semibold text-red-800">{t(error)}</p>}
        </div>
      )}
    </main>
  );
}
