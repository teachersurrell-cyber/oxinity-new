import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authenticateDemoAccount, storeDemoAccount } from '../auth/demoSession';
import { useLanguage } from '../i18n/LanguageContext';

export default function SignIn({ onSignIn }) {
  const { t } = useLanguage();
  const [email, setEmail] = useState('teacher001@example.test');
  const [password, setPassword] = useState('teacher-demo');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const account = authenticateDemoAccount(email, password);
    if (!account) {
      setError('That demo email and password do not match. Use one of the sample accounts below.');
      return;
    }

    try {
      storeDemoAccount(account);
    } catch {
      setError('This browser could not save the demo session. Check local storage settings and try again.');
      return;
    }

    onSignIn(account);
    const defaultPath = account.role === 'teacher' ? '/teacher-portal' : '/student-portal';
    const requestedPath = location.state?.from;
    navigate(typeof requestedPath === 'string' ? requestedPath : defaultPath, { replace: true });
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-28 sm:pt-32">
      <div className="grid overflow-hidden rounded-[2rem] border border-primary/10 bg-surface-container-low shadow-xl lg:grid-cols-[1fr_0.9fr]">
        <section className="bg-gradient-to-br from-primary via-primary-dim to-secondary p-8 text-on-primary sm:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-on-primary/80">{t('Oxinity account')}</p>
          <h1 className="mt-4 font-headline text-4xl font-extrabold leading-tight sm:text-5xl">{t('Welcome to your learning space.')}</h1>
          <p className="mt-5 max-w-lg leading-relaxed text-on-primary/90">
            {t('Sign in to open a student workspace or explore the teacher portal prototype.')}
          </p>
          <div className="mt-10 rounded-2xl border border-white/20 bg-black/10 p-5 text-sm leading-relaxed">
            <p className="font-extrabold">{t('Prototype access only')}</p>
            <p className="mt-2 text-on-primary/85">
              {t('This front-end demo uses fictitious data and local browser storage. It is not secure authentication and must not be used for real accounts, documents, or payment details.')}
            </p>
          </div>
          <Link to="/" className="mt-8 inline-flex items-center gap-2 font-bold text-on-primary underline decoration-white/40 underline-offset-4 hover:decoration-white">
            <span aria-hidden="true">←</span> {t('Back to Oxinity')}
          </Link>
        </section>

        <section className="p-8 sm:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">{t('Sign in')}</p>
          <h2 className="mt-2 font-headline text-3xl font-extrabold text-on-surface">{t('Choose your workspace')}</h2>
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-on-surface">{t('Email')}</span>
              <input
                autoComplete="username"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="min-h-12 w-full rounded-xl border border-primary/15 bg-surface-container-lowest px-4 py-3 text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-on-surface">{t('Password')}</span>
              <input
                autoComplete="current-password"
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="min-h-12 w-full rounded-xl border border-primary/15 bg-surface-container-lowest px-4 py-3 text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              />
            </label>
            {error && <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm font-medium text-red-700 dark:text-red-200">{t(error)}</p>}
            <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 py-3 font-bold text-on-primary transition hover:bg-primary-dim focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary">
              {t('Sign in to Oxinity')}
            </button>
          </form>

          <div className="mt-8 border-t border-primary/10 pt-6">
            <h3 className="text-sm font-extrabold text-on-surface">{t('Demo accounts')}</h3>
            <dl className="mt-3 space-y-3 text-sm">
              <div className="rounded-xl bg-surface p-3">
                <dt className="font-bold text-on-surface">{t('Teacher portal')}</dt>
                <dd className="mt-1 text-on-surface-variant">teacher001@example.test</dd>
                <dd className="text-on-surface-variant">{t('Password: teacher-demo')}</dd>
              </div>
              <div className="rounded-xl bg-surface p-3">
                <dt className="font-bold text-on-surface">{t('Student workspace · demo')}</dt>
                <dd className="mt-1 text-on-surface-variant">student@example.test</dd>
                <dd className="text-on-surface-variant">{t('Password: student-demo')}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-on-surface-variant">
              {t('Any of the 100 fictional teacher emails can use the teacher demo password. No account data is sent to a server.')}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
