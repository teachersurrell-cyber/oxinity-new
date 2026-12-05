import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import teachers from '../data/teachers.json';
import { useLanguage } from '../i18n/LanguageContext';
import { getClassroom } from '../shared/classrooms';

const sections = [
  { id: 'business', label: 'Business', icon: 'account_balance' },
  { id: 'classes', label: 'Classes', icon: 'calendar_month' },
  { id: 'teacher', label: 'Teacher', icon: 'person' },
  { id: 'activities', label: 'Activities', icon: 'auto_stories' },
  { id: 'lmc', label: 'LMC', icon: 'video_library' },
  { id: 'partners', label: 'Partners', icon: 'groups' },
];

const sectionPages = {
  business: [
    { id: 'overview', label: 'Overview' },
    { id: 'students', label: 'Students' },
    { id: 'clients', label: 'Clients' },
    { id: 'salesforce', label: 'Salesforce' },
    { id: 'generated', label: 'Generated' },
  ],
  classes: [
    { id: 'timetable', label: 'Time table' },
    { id: 'attendance', label: 'Attendance' },
    { id: 'groups', label: 'Groups' },
    { id: 'students', label: 'Students' },
    { id: 'venues', label: 'Venues' },
  ],
  teacher: [
    { id: 'info', label: 'Info' },
    { id: 'feedback', label: 'Feedback' },
    { id: 'contracts', label: 'Contracts' },
    { id: 'salesforce', label: 'Salesforce' },
    { id: 'generated', label: 'Generated' },
    { id: 'web', label: 'Web' },
  ],
};

const demoStudents = [
  { name: 'Daniel Camps', email: 'student001@example.test', level: 'T2', status: 'Active' },
  { name: 'Student 002', email: 'student002@example.test', level: 'B1', status: 'Active' },
  { name: 'Student 003', email: 'student003@example.test', level: 'B2', status: 'Trial' },
];

const groups = [
  { name: 'TEENS_2 · T2', students: '1 sample student', schedule: 'Saturday · 18:00', status: 'Active' },
  { name: 'Conversation Practice · Group 02', students: '2 demo students', schedule: 'Wednesday · 18:00', status: 'Upcoming' },
];

const classroom = getClassroom('teens-t2');

function PortalTable({ columns, rows, emptyMessage = 'No sample records to show.' }) {
  const { t } = useLanguage();

  if (!rows.length) {
    return <p className="rounded-2xl bg-surface p-5 text-sm text-on-surface-variant">{t(emptyMessage)}</p>;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-on-surface/10">
      <table className="w-full min-w-[700px] border-collapse text-left text-sm">
        <thead className="bg-surface-container-high text-xs uppercase tracking-wider text-on-surface-variant">
          <tr>{columns.map((column) => <th key={column} scope="col" className="px-4 py-3 font-bold">{t(column)}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-on-surface/10 bg-surface">
          {rows.map((row, index) => (
            <tr key={`${row[0]}-${index}`} className="text-on-surface">
              {row.map((cell, cellIndex) => <td key={`${cellIndex}-${cell}`} className="px-4 py-3">{typeof cell === 'string' ? t(cell) : cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PageIntro({ eyebrow, title, description }) {
  const { t } = useLanguage();

  return (
    <div className="mb-6">
      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">{t(eyebrow)}</p>
      <h2 className="mt-2 font-headline text-2xl font-extrabold text-on-surface sm:text-3xl">{t(title)}</h2>
      {description && <p className="mt-2 max-w-3xl leading-relaxed text-on-surface-variant">{t(description)}</p>}
    </div>
  );
}

function StatCard({ label, value, detail, icon, prominent = false }) {
  const { t } = useLanguage();

  return (
    <article className={`rounded-2xl border border-on-surface/10 bg-surface p-5 ${prominent ? 'sm:p-6' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-on-surface-variant">{t(label)}</p>
          <p className={`mt-2 font-headline font-extrabold text-on-surface ${prominent ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>{t(value)}</p>
        </div>
        <span className="material-symbols-outlined rounded-xl bg-primary/10 p-2 text-xl text-primary" aria-hidden="true">{icon}</span>
      </div>
      <p className="mt-3 text-xs text-on-surface-variant">{t(detail)}</p>
    </article>
  );
}

function BusinessOverview() {
  const { t } = useLanguage();
  const balances = [
    { label: 'Balance', value: '€46.80', detail: 'Sample account balance', icon: 'account_balance_wallet' },
    { label: 'Withheld', value: '€10.80', detail: 'Sample amount pending', icon: 'lock_clock' },
    { label: 'Available', value: '€36.00', detail: 'Sample available funds', icon: 'payments' },
    { label: 'Clearing', value: '€0.00', detail: 'No sample amount clearing', icon: 'sync' },
    { label: 'Transferable', value: '€25.20', detail: 'Sample transferable amount', icon: 'outbox' },
  ];

  return (
    <div className="space-y-7">
      <PageIntro eyebrow="Business · screenshot example" title="Earnings overview" description="Example balance figures transcribed from the supplied portal reference; this prototype is not connected to payroll or a payment provider." />
      <div className="grid gap-4 sm:grid-cols-2">
        {balances.filter((balance) => ['Balance', 'Available'].includes(balance.label)).map((balance) => <StatCard key={balance.label} {...balance} prominent />)}
      </div>
      <section className="rounded-2xl border border-on-surface/10 bg-surface p-5 sm:p-6" aria-label={t('Other balance details')}>
        <div className="grid gap-4 sm:grid-cols-3 sm:divide-x sm:divide-on-surface/10">
          {balances.filter((balance) => !['Balance', 'Available'].includes(balance.label)).map((balance) => (
            <div key={balance.label} className="flex items-center justify-between gap-4 sm:px-4 sm:first:pl-0 sm:last:pr-0">
              <div>
                <p className="text-sm font-semibold text-on-surface-variant">{t(balance.label)}</p>
                <p className="mt-1 text-xl font-extrabold text-on-surface">{t(balance.value)}</p>
                <p className="mt-1 text-xs text-on-surface-variant">{t(balance.detail)}</p>
              </div>
              <span className="material-symbols-outlined rounded-xl bg-primary/10 p-2 text-xl text-primary" aria-hidden="true">{balance.icon}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="rounded-2xl border border-on-surface/10 bg-surface p-5 sm:p-7">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="font-headline text-xl font-extrabold text-on-surface">{t('Monthly activity')}</h3>
            <p className="mt-1 text-sm text-on-surface-variant">{t('Fictional teaching hours and amounts')}</p>
          </div>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{t('EUR · demo')}</span>
        </div>
        <PortalTable
          columns={['Month', 'Gross', 'Oxinity fee', 'Classes', 'Teaching hours', 'Net']}
          rows={[
            ['December 2026', '€18.00', '€1.35', '1', '1.50 h', '€16.65'],
            ['November 2026', '€64.80', '€4.86', '4', '5.40 h', '€59.94'],
            ['October 2026', '€36.00', '€2.70', '2', '3.00 h', '€33.30'],
          ]}
        />
      </section>
    </div>
  );
}

function TeacherInfo({ teacher }) {
  const { t, translateTeacherBio } = useLanguage();
  const [availableSlots, setAvailableSlots] = useState(['Mon-09:00', 'Wed-14:00', 'Fri-11:00']);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const times = ['09:00', '11:00', '14:00', '16:00'];

  function toggleSlot(slot) {
    setAvailableSlots((current) => (
      current.includes(slot) ? current.filter((item) => item !== slot) : [...current, slot]
    ));
  }

  return (
    <div className="space-y-6">
      <PageIntro eyebrow="Teacher · info" title="Profile and teaching details" description="All values below are fictitious examples. File uploads and payment details are disabled in this prototype." />
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="min-w-0 rounded-2xl border border-on-surface/10 bg-surface p-5 sm:p-7">
          <h3 className="font-headline text-xl font-extrabold text-on-surface">{t('Personal info')}</h3>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div><dt className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">{t('Name')}</dt><dd className="mt-1 font-semibold text-on-surface">{teacher.name}</dd></div>
            <div><dt className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">{t('Email')}</dt><dd className="mt-1 break-all font-semibold text-on-surface">{teacher.email}</dd></div>
            <div><dt className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">{t('Specialty')}</dt><dd className="mt-1 font-semibold text-on-surface">{t(teacher.specialty)}</dd></div>
            <div><dt className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">{t('Location')}</dt><dd className="mt-1 font-semibold text-on-surface">{t(teacher.location)}</dd></div>
          </dl>
          <div className="mt-6 border-t border-on-surface/10 pt-5">
            <h4 className="font-bold text-on-surface">{t('Profile')}</h4>
            <p className="mt-2 leading-relaxed text-on-surface-variant">{translateTeacherBio(teacher.bio)}</p>
            <p className="mt-4 text-sm text-on-surface-variant">{t('Teaching experience and qualifications: Sample profile information for layout testing.')}</p>
          </div>
        </div>
        <div className="min-w-0 rounded-2xl border border-on-surface/10 bg-surface p-5 sm:p-7">
          <h3 className="font-headline text-xl font-extrabold text-on-surface">{t('Teaching preferences')}</h3>
          <p className="mt-2 text-sm text-on-surface-variant">{t('Set example availability below. Changes are temporary and stay in this page only.')}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {teacher.languages.map((language) => <span key={language} className="rounded-full bg-secondary/10 px-3 py-1.5 text-sm font-bold text-secondary">{t(language)}</span>)}
            <span className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-bold text-primary">{t('€18 / hour · demo')}</span>
          </div>
          <p className="mt-6 text-sm font-bold text-on-surface">{t('Weekly availability · Africa/Harare')}</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[440px] text-center text-xs">
              <thead><tr><th className="p-2 text-left text-on-surface-variant">{t('Time')}</th>{days.map((day) => <th key={day} className="p-2 text-on-surface-variant">{t(day)}</th>)}</tr></thead>
              <tbody>
                {times.map((time) => (
                  <tr key={time} className="border-t border-on-surface/10">
                    <th scope="row" className="p-2 text-left font-semibold text-on-surface-variant">{time}</th>
                    {days.map((day) => {
                      const slot = `${day}-${time}`;
                      const selected = availableSlots.includes(slot);
                      return (
                        <td key={slot} className="p-1">
                          <button
                            type="button"
                            aria-label={t('{day} {time}, {status}', { day: t(day), time, status: t(selected ? 'Available' : 'Unavailable') })}
                            aria-pressed={selected}
                            onClick={() => toggleSlot(slot)}
                            className={`h-8 w-8 rounded-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${selected ? 'bg-secondary text-white' : 'bg-surface-container-high text-on-surface-variant hover:bg-primary/15'}`}
                          >
                            {selected ? '✓' : '·'}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <article className="rounded-2xl border border-on-surface/10 bg-surface p-5 sm:p-7">
          <h3 className="font-headline text-xl font-extrabold text-on-surface">{t('Documents and qualifications')}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {['CV', 'Teaching certificate', 'Identity document'].map((document) => (
              <li key={document} className="flex items-center justify-between gap-4 rounded-xl bg-surface px-4 py-3">
                <span className="font-semibold text-on-surface">{t(document)}</span>
                <span className="text-xs font-bold text-on-surface-variant">{t('Not uploaded')}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-on-surface-variant">{t('Uploads are disabled. Do not select or enter real identity documents in this demo.')}</p>
        </article>
        <article className="rounded-2xl border border-on-surface/10 bg-surface p-5 sm:p-7">
          <h3 className="font-headline text-xl font-extrabold text-on-surface">{t('Payments and documents to sign')}</h3>
          <p className="mt-4 rounded-xl bg-surface px-4 py-3 text-sm text-on-surface-variant">{t('Bank details: Not connected · no payment information stored')}</p>
          <p className="mt-3 rounded-xl bg-surface px-4 py-3 text-sm text-on-surface-variant">{t('Agreements: No documents awaiting signature in this demo')}</p>
          <p className="mt-4 text-xs leading-relaxed text-on-surface-variant">{t('Real contracts and bank data require a secure server and are intentionally not collected here.')}</p>
        </article>
      </section>
    </div>
  );
}

function FeedbackPage() {
  const { t } = useLanguage();
  const feedback = [
    { name: 'Student 001', rating: '5.0', note: 'Clear explanations and practical speaking activities.' },
    { name: 'Student 002', rating: '4.8', note: 'A supportive lesson with useful feedback.' },
  ];
  return (
    <div>
      <PageIntro eyebrow="Teacher · feedback" title="Student feedback" description="Fictional sample comments for previewing the teacher feedback page." />
      <div className="grid gap-4 md:grid-cols-2">
        {feedback.map((item) => (
          <article key={item.name} className="rounded-2xl border border-on-surface/10 bg-surface p-6">
            <p className="flex items-center gap-1 text-sm font-bold text-primary">
              <span className="material-symbols-outlined text-base" aria-hidden="true">star</span>
              {item.rating} · {t('Demo rating')}
            </p>
            <p className="mt-3 leading-relaxed text-on-surface">{t(item.note)}</p>
            <p className="mt-5 text-sm font-semibold text-on-surface-variant">{item.name} · {t('fictional student')}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function ContractsPage() {
  const { t } = useLanguage();

  return (
    <div>
      <PageIntro eyebrow="Teacher · contracts" title="Contracts and documents" description="Sample status only. This prototype does not provide legal documents or electronic signatures." />
      <article className="flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-on-surface/10 bg-surface p-6 sm:p-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-primary">{t('Demo document')}</p>
          <h3 className="mt-2 font-headline text-xl font-extrabold text-on-surface">{t('Teacher agreement preview')}</h3>
          <p className="mt-2 text-sm text-on-surface-variant">{t('No real agreement is stored or awaiting signature.')}</p>
        </div>
        <span className="rounded-full bg-surface px-4 py-2 text-sm font-bold text-on-surface-variant">{t('Preview only')}</span>
      </article>
    </div>
  );
}

function LeadTable() {
  return (
    <div>
      <PageIntro eyebrow="Business · demo" title="Lead tracker" description="A fictional pipeline preview; no Salesforce service is connected." />
      <PortalTable
        columns={['Lead', 'Interest', 'Status', 'Next step']}
        rows={[
          ['Prospect 001', 'Business English', 'New', 'Schedule a sample'],
          ['Prospect 002', 'Conversation practice', 'Contacted', 'Follow up'],
          ['Prospect 003', 'Grammar foundations', 'Considering', 'Share course details'],
        ]}
      />
    </div>
  );
}

function GeneratedPage() {
  const { t } = useLanguage();
  return (
    <div>
      <PageIntro eyebrow="Generated · demo" title="Generated learning resources" description="Sample teaching materials for previewing this portal section." />
      <div className="grid gap-4 md:grid-cols-2">
        {[
          ['Meeting warm-up', 'A short role-play for opening a team meeting and sharing an update.'],
          ['Conversation prompts', 'Three everyday questions to practise follow-up questions and turn-taking.'],
        ].map(([title, description]) => (
          <article key={title} className="rounded-2xl border border-on-surface/10 bg-surface p-6">
            <span className="material-symbols-outlined text-2xl text-primary" aria-hidden="true">auto_awesome</span>
            <h3 className="mt-3 font-headline text-lg font-extrabold text-on-surface">{t(title)}</h3>
            <p className="mt-2 leading-relaxed text-on-surface-variant">{t(description)}</p>
            <span className="mt-4 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{t('Sample resource')}</span>
          </article>
        ))}
      </div>
    </div>
  );
}

function ClassesPage({ page, setPage }) {
  const { t } = useLanguage();

  if (page === 'attendance') {
    return <ClassSessionDetails />;
  }

  if (page === 'groups') {
    return (
      <div>
        <PageIntro eyebrow="Classes · groups" title="Teaching groups" description="Fictional groups for exploring teacher workflows." />
        <PortalTable columns={['Group', 'Students', 'Schedule', 'Status']} rows={groups.map((group) => [group.name, group.students, group.schedule, group.status])} />
      </div>
    );
  }

  if (page === 'students') {
    return (
      <div>
        <PageIntro eyebrow="Classes · students" title="Student roster" description="Example learners assigned to demo groups." />
        <PortalTable columns={['Student', 'Email', 'Level', 'Status']} rows={demoStudents.map((student) => [student.name, student.email, student.level, student.status])} />
      </div>
    );
  }

  if (page === 'venues') {
    return (
      <div>
        <PageIntro eyebrow="Classes · venues" title="Teaching venues" description="Example online venues available in the prototype." />
        <PortalTable columns={['Venue', 'Format', 'Time zone', 'Status']} rows={[
          [classroom.location, 'Live online classroom', 'Africa/Harare', 'Joinable demo'],
          ['Conversation practice room', 'Online', 'UTC', 'Available'],
        ]} />
      </div>
    );
  }

  return (
    <div>
      <PageIntro eyebrow="Classes · time table" title="Your teaching schedule" description="Schedule details from the supplied portal reference, with a shared live room for the teacher and student demo accounts." />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-container-low px-4 py-3 text-sm">
        <p className="flex items-center gap-2 font-semibold text-on-surface">
          <span className="material-symbols-outlined text-lg text-primary" aria-hidden="true">calendar_month</span>
          {t('Week of 30 Nov – 6 Dec 2026')}
        </p>
        <p className="text-on-surface-variant">{t('Africa/Harare · UTC+02')}</p>
      </div>
      <div className="mb-5 grid gap-4 sm:grid-cols-2">
        <StatCard label="This week" value="1 class" detail="Sample schedule" icon="event" />
        <StatCard label="Teaching time" value="30 minutes" detail="Sample lesson duration" icon="schedule" />
      </div>
      <PortalTable columns={['Day', 'Time', 'Level', 'Class', 'Group', 'Venue', 'Join']} rows={[
        [
          'Saturday',
          classroom.time,
          classroom.level,
          classroom.title,
          classroom.specialization,
          classroom.location,
          <Link to={`/classroom/${classroom.id}`} className="font-bold text-primary hover:text-primary-dim">{t('Join class')} →</Link>,
        ],
        ['Monday', '20:00–20:30', 'T2', 'Conversation practice', 'TEENS_2', classroom.location, 'Cancelled'],
      ]} />
      <button type="button" onClick={() => setPage('groups')} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-on-primary hover:bg-primary-dim">
      <span className="material-symbols-outlined text-lg" aria-hidden="true">add</span> {t('View teaching groups')}
      </button>
    </div>
  );
}

function ClassSessionDetails() {
  const { t } = useLanguage();
  const [selectedLesson, setSelectedLesson] = useState(classroom.lessons[0]);

  return (
    <div>
      <PageIntro
        eyebrow="Classes · attendance"
        title="Lesson and attendance record"
        description="Class details, attendance, and lesson feedback based on the supplied teacher-portal reference."
      />
      <section className="mb-6 rounded-2xl border border-on-surface/10 bg-surface-container-low p-5 sm:p-6" aria-label={t('Class details')}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="font-headline text-xl font-extrabold text-on-surface">{t(classroom.title)}</h3>
            <p className="mt-1 text-sm text-on-surface-variant">{t('Level {level} · {specialization}', { level: classroom.level, specialization: classroom.specialization })}</p>
          </div>
          <Link to={`/classroom/${classroom.id}`} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-on-primary hover:bg-primary-dim">
            <span className="material-symbols-outlined text-lg" aria-hidden="true">video_call</span>
            {t('Join live class')}
          </Link>
        </div>
        <dl className="mt-5 grid gap-4 border-t border-on-surface/10 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Date', classroom.recordDate],
            ['Time', classroom.time],
            ['Location', classroom.location],
            ['Specialization', classroom.specialization],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">{t(label)}</dt>
              <dd className="mt-1 font-semibold text-on-surface">{t(value)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mb-5 flex gap-2 overflow-x-auto border-b border-on-surface/10 pb-2" role="tablist" aria-label={t('Lesson tabs')}>
        {classroom.lessons.map((lesson) => (
          <button
            key={lesson.title}
            id={`lesson-${lesson.type ?? lesson.title.toLowerCase().replaceAll(' ', '-')}-tab`}
            type="button"
            role="tab"
            aria-selected={selectedLesson.title === lesson.title}
            onClick={() => setSelectedLesson(lesson)}
            className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              selectedLesson.title === lesson.title ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
            }`}
          >
            {t(lesson.title)}
          </button>
        ))}
      </div>

      <section
        role="tabpanel"
        aria-labelledby={`lesson-${selectedLesson.type ?? selectedLesson.title.toLowerCase().replaceAll(' ', '-')}-tab`}
        className="rounded-2xl border border-on-surface/10 bg-surface p-5 sm:p-6"
      >
        {selectedLesson.type === 'attendance' ? (
          <>
            <h3 className="font-headline text-lg font-extrabold text-on-surface">{t('Attendance')}</h3>
            <p className="mt-1 text-sm text-on-surface-variant">{t('Sample record from the supplied class reference.')}</p>
            <PortalTable columns={['Student', 'Group', 'Date', 'Attendance']} rows={[
              [classroom.student.name, classroom.specialization, classroom.recordDate, classroom.student.status],
            ]} />
            <div className="mt-5">
              <p className="text-sm font-bold text-on-surface">{t('Sample learner feedback')}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {classroom.student.feedback.map((rating, index) => (
                  <span
                    key={`${rating}-${index}`}
                    className={`rounded-full px-3 py-1.5 text-sm font-bold ${rating >= 3 ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}
                  >
                    {t('Activity {number}: {rating}/5', { number: index + 1, rating })}
                  </span>
                ))}
              </div>
            </div>
          </>
        ) : selectedLesson.type === 'questions' ? (
          <>
            <h3 className="font-headline text-lg font-extrabold text-on-surface">{t('Quick questions')}</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-on-surface-variant">
              <li>{t('What did you do yesterday?')}</li>
              <li>{t('Which social media do you use to keep in touch with friends?')}</li>
              <li>{t('What have you been learning recently?')}</li>
            </ul>
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">{t(selectedLesson.category)}</p>
                <h3 className="mt-1 font-headline text-lg font-extrabold text-on-surface">{t(selectedLesson.title)}</h3>
              </div>
              <div className="flex items-center gap-1 text-sky-600" aria-label={t('Sample feedback: {rating} out of 5', { rating: selectedLesson.rating })}>
                {Array.from({ length: 5 }, (_, index) => (
                  <span key={index} className="material-symbols-outlined text-xl" aria-hidden="true">
                    {index < selectedLesson.rating ? 'star' : 'star_outline'}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">
              {t('Sample learner feedback for this lesson topic. The live room is separate from this example record.')}
            </p>
          </>
        )}
      </section>
    </div>
  );
}

function BusinessPage({ page }) {
  if (page === 'overview') return <BusinessOverview />;
  if (page === 'salesforce') return <LeadTable />;
  if (page === 'generated') return <GeneratedPage />;
  if (page === 'students') {
    return (
      <div>
        <PageIntro eyebrow="Business · students" title="Student accounts" description="Fictional learner accounts related to your demo classes." />
        <PortalTable columns={['Name', 'Email', 'Level', 'Status']} rows={demoStudents.map((student) => [student.name, student.email, student.level, student.status])} />
      </div>
    );
  }
  return (
    <div>
      <PageIntro eyebrow="Business · clients" title="Client accounts" description="Sample organisations for testing the business workspace." />
      <PortalTable columns={['Client', 'Contact', 'Classes', 'Status']} rows={[
        ['Demo Company North', 'client001@example.test', '1 group', 'Active'],
        ['Sample Learning Team', 'client002@example.test', '1 group', 'Prospect'],
      ]} />
    </div>
  );
}

function TeacherPage({ page, teacher }) {
  const { t, translateTeacherBio } = useLanguage();
  if (page === 'info') return <TeacherInfo teacher={teacher} />;
  if (page === 'feedback') return <FeedbackPage />;
  if (page === 'contracts') return <ContractsPage />;
  if (page === 'salesforce') return <LeadTable />;
  if (page === 'generated') return <GeneratedPage />;
  return (
    <div>
      <PageIntro eyebrow="Teacher · web profile" title="Public profile preview" description="This sample card previews how a fictional teacher could appear in the public directory." />
      <article className="max-w-2xl rounded-3xl border border-on-surface/10 bg-surface p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary font-headline text-lg font-extrabold text-on-primary" aria-hidden="true">
            {teacher.name.split(' ').map((part) => part[0]).join('')}
          </span>
          <div>
            <h3 className="font-headline text-xl font-extrabold text-on-surface">{teacher.name}</h3>
            <p className="text-sm font-semibold text-primary">{t(teacher.specialty)}</p>
          </div>
        </div>
        <p className="mt-5 leading-relaxed text-on-surface-variant">{translateTeacherBio(teacher.bio)}</p>
        <p className="mt-4 text-sm font-semibold text-on-surface">{teacher.languages.map((language) => t(language)).join(', ')} · {t(teacher.location)}</p>
        <span className="mt-5 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{t('Fictional profile preview')}</span>
      </article>
    </div>
  );
}

function MiscPage({ section }) {
  const { t } = useLanguage();
  const content = {
    activities: {
      eyebrow: 'Activities · demo',
      title: 'Teaching activities',
      description: 'A small sample library of lesson starters and classroom practice.',
      items: ['Meeting role-play · Business English', 'Daily routine questions · A2', 'Opinion prompts · Conversation'],
    },
    lmc: {
      eyebrow: 'Learning management center · demo',
      title: 'Learning resources',
      description: 'Example materials and teaching resources for the teacher workspace.',
      items: ['Lesson plans', 'Online exercises', 'Teaching guides'],
    },
    partners: {
      eyebrow: 'Partners · demo',
      title: 'Partner network',
      description: 'Fictional partner records for demonstrating the portal section.',
      items: ['Partner organisation 001', 'Partner organisation 002'],
    },
  }[section];

  return (
    <div>
      <PageIntro eyebrow={content.eyebrow} title={content.title} description={content.description} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {content.items.map((item) => (
          <article key={item} className="rounded-2xl border border-on-surface/10 bg-surface p-5">
            <span className="material-symbols-outlined text-2xl text-primary" aria-hidden="true">auto_stories</span>
            <h3 className="mt-3 font-bold text-on-surface">{t(item)}</h3>
            <p className="mt-2 text-sm text-on-surface-variant">{t('Sample item · demo only')}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function TeacherPortal({ account }) {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const sectionParam = searchParams.get('section');
  const activeSection = sections.some((section) => section.id === sectionParam) ? sectionParam : 'business';
  const tabs = sectionPages[activeSection] ?? [];
  const pageParam = searchParams.get('page');
  const activePage = tabs.some((page) => page.id === pageParam)
    ? pageParam
    : tabs[0]?.id ?? 'overview';
  const teacher = teachers.find((item) => item.id === account.teacherId) ?? teachers[0];
  const section = sections.find((item) => item.id === activeSection);

  function selectSection(sectionId) {
    const defaultPage = sectionPages[sectionId]?.[0]?.id ?? 'overview';
    setSearchParams({ section: sectionId, page: defaultPage });
  }

  function selectPage(pageId) {
    setSearchParams({ section: activeSection, page: pageId });
  }

  function renderPage() {
    if (activeSection === 'business') return <BusinessPage page={activePage} />;
    if (activeSection === 'classes') return <ClassesPage page={activePage} setPage={selectPage} />;
    if (activeSection === 'teacher') return <TeacherPage page={activePage} teacher={teacher} />;
    return <MiscPage section={activeSection} />;
  }

  return (
    <div className="mx-auto max-w-[1500px] px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">{t('Teacher portal · prototype')}</p>
          <h1 className="mt-2 font-headline text-3xl font-extrabold text-on-surface sm:text-4xl">{t('Welcome, {name}', { name: teacher.name })}</h1>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-on-surface/10 bg-surface px-3 py-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-primary to-secondary text-sm font-bold text-on-primary" aria-hidden="true">
            {teacher.name.split(' ').map((part) => part[0]).join('')}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-on-surface">{teacher.name}</p>
            <p className="break-all text-xs text-on-surface-variant">{teacher.email}</p>
          </div>
        </div>
      </div>

      <div className="mb-4 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm leading-relaxed text-slate-800">
        <span className="material-symbols-outlined shrink-0 text-sky-600" aria-hidden="true">info</span>
        <p><strong>{t('Demo portal:')}</strong> {t('all earnings, students, schedules, feedback, and profile information are fictional. Do not add real personal, bank, or identity data.')}</p>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-5">
        <aside className="min-w-0 rounded-2xl border border-on-surface/10 bg-surface p-3 lg:sticky lg:top-24">
          <p className="px-3 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-on-surface-variant">{t('Workspace')}</p>
          <nav aria-label={t('Teacher portal sections')} className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:flex lg:flex-col lg:pb-0">
            {sections.map((item) => {
              const active = item.id === activeSection;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => selectSection(item.id)}
                  className={`flex min-h-11 w-full min-w-0 items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-2.5 sm:px-3 sm:text-sm lg:py-2.5 ${
                    active ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined shrink-0 text-xl" aria-hidden="true">{item.icon}</span>
                  <span className="min-w-0 break-words leading-tight">{t(item.label)}</span>
                </button>
              );
            })}
          </nav>
          <div className="mt-4 hidden rounded-2xl bg-surface p-4 text-xs leading-relaxed text-on-surface-variant lg:block">
            {t('Prototype UI only. Account roles are stored in this browser and are not secure authorization.')}
          </div>
        </aside>

        <section className="min-w-0 rounded-2xl border border-on-surface/10 bg-surface p-4 sm:p-6 lg:p-7" aria-label={t(`${section.label} workspace`)}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">{t(`${section.label} workspace`)}</p>
            <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">{t('Fictional data')}</span>
          </div>

          {tabs.length > 1 && (
            <div className="mb-6 flex gap-2 overflow-x-auto border-b border-on-surface/10 pb-2" role="tablist" aria-label={t(`${section.label} pages`)}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  id={`${activeSection}-${tab.id}-tab`}
                  role="tab"
                  aria-selected={activePage === tab.id}
                  aria-controls="portal-page-panel"
                  onClick={() => selectPage(tab.id)}
                  className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    activePage === tab.id ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface hover:text-on-surface'
                  }`}
                >
                  {t(tab.label)}
                </button>
              ))}
            </div>
          )}

          <div
            id="portal-page-panel"
            role={tabs.length > 1 ? 'tabpanel' : undefined}
            aria-labelledby={tabs.length > 1 ? `${activeSection}-${activePage}-tab` : undefined}
            tabIndex={tabs.length > 1 ? 0 : undefined}
          >
            {renderPage()}
          </div>
        </section>
      </div>
    </div>
  );
}
