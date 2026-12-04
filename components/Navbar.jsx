import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import lightLogo from '../assets/images/oxinity-logo-light.png';
import darkLogo from '../assets/images/oxinity-logo-dark.png';
import { useLanguage } from '../i18n/LanguageContext';

function LanguageIcon() {
  return <span className="material-symbols-outlined text-xl leading-none" aria-hidden="true">translate</span>;
}

function LanguageMenuEmoji({ language }) {
  return <span aria-hidden="true" className="text-xl leading-none">{language.emoji}</span>;
}

function LanguageSwitcher({ closeMenu }) {
  const { locale, languages, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const selectedLanguage = languages.find((language) => language.code === locale) ?? languages[0];

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={`${t('Change language')}: ${selectedLanguage.name}`}
        aria-expanded={open}
        aria-controls="language-menu"
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-primary/10 bg-surface px-2.5 py-2 text-sm font-bold text-on-surface transition hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        title={t('Translations are built in and work offline.')}
      >
        <LanguageIcon />
        <span className="hidden min-[360px]:inline">{selectedLanguage.shortName}</span>
        <span className="material-symbols-outlined text-lg" aria-hidden="true">expand_more</span>
      </button>
      {open && (
        <div id="language-menu" role="menu" aria-label={t('Display language')} className="fixed left-5 right-5 top-[4.5rem] z-[60] rounded-2xl border border-primary/10 bg-surface-container-low p-2 shadow-2xl sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-72">
          <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-on-surface-variant">{t('Display language')}</p>
          {languages.map((language) => (
            <button
              key={language.code}
              type="button"
              role="menuitemradio"
              aria-checked={locale === language.code}
              onClick={() => {
                setLocale(language.code);
                setOpen(false);
                closeMenu();
              }}
              className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold text-on-surface transition hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <LanguageMenuEmoji language={language} />
              <span className="flex-1">{language.name}</span>
              {locale === language.code && <span className="material-symbols-outlined text-lg text-primary" aria-hidden="true">check</span>}
            </button>
          ))}
          <p className="mt-1 border-t border-primary/10 px-3 pt-2 text-xs leading-relaxed text-on-surface-variant">{t('Translations are built in and work offline.')}</p>
        </div>
      )}
    </div>
  );
}

const Navbar = ({ isDarkMode, toggleDarkMode, account, onSignOut }) => {
  const { t } = useLanguage();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const isResourcesPage = location.pathname === '/blog'
    || location.pathname.startsWith('/blog/')
    || location.pathname === '/resources'
    || location.pathname.startsWith('/resources/');
  const isCurrent = (path) => (path === '/resources' && isResourcesPage)
    || location.pathname === path
    || (path === '/courses' && location.pathname.startsWith('/courses/'));
  const isActive = (path) => isCurrent(path)
    ? 'text-primary'
    : 'text-on-surface-variant hover:text-primary';
  const navLinkClass = (path) => `rounded-lg px-3 py-2 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isActive(path)}`;
  const closeMenu = () => setMenuOpen(false);
  const portalPath = account?.role === 'teacher' ? '/teacher-portal' : '/student-portal';
  const portalLabel = t(account?.role === 'teacher' ? 'Teacher portal' : 'Student portal');

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-primary/10 bg-surface shadow-sm">
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-3.5 sm:px-6 sm:py-4">
        <Link to="/" onClick={closeMenu} aria-label={`${t('Home')} · Oxinity`} className="flex shrink-0 items-center rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
          <img src={isDarkMode ? darkLogo : lightLogo} alt={t('Oxinity — Teaching & Learning Accelerator')} className="h-8 w-auto min-[360px]:h-10 sm:h-12" />
        </Link>
        <div className="hidden items-center gap-2 lg:flex" aria-label={t('Main navigation')}>
          <Link aria-current={isCurrent('/') ? 'page' : undefined} className={navLinkClass('/')} to="/">{t('Home')}</Link>
          <Link aria-current={location.pathname === '/courses' ? 'page' : undefined} className={navLinkClass('/courses')} to="/courses">{t('Courses')}</Link>
          <Link aria-current={isResourcesPage ? 'page' : undefined} className={navLinkClass('/resources')} to="/resources">{t('Resources')}</Link>
          <Link aria-current={location.pathname === '/teachers' ? 'page' : undefined} className={navLinkClass('/teachers')} to="/teachers">{t('Teachers')}</Link>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher closeMenu={closeMenu} />
          <button type="button" onClick={toggleDarkMode} aria-label={t(isDarkMode ? 'Switch to light mode' : 'Switch to dark mode')} className="material-symbols-outlined rounded-lg p-2 text-on-surface-variant transition-all hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </button>
          {account ? (
            <>
              <Link to={portalPath} onClick={closeMenu} className="hidden rounded-xl bg-gradient-to-br from-primary to-secondary px-4 py-3 text-sm font-bold text-on-primary transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:inline-flex">
                {portalLabel}
              </Link>
              <button type="button" onClick={onSignOut} className="hidden rounded-xl px-3 py-3 text-sm font-bold text-on-surface-variant transition hover:bg-surface-container-low hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:inline-flex">
                {t('Sign out')}
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hidden rounded-xl px-3 py-3 text-sm font-bold text-on-surface-variant transition hover:bg-surface-container-low hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:inline-flex">{t('Sign in')}</Link>
              <Link to="/courses" className="hidden rounded-xl bg-gradient-to-br from-primary to-secondary px-5 py-3 text-sm font-bold text-on-primary transition hover:-translate-y-0.5 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:inline-flex">{t('Explore courses')}</Link>
            </>
          )}
          <button type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={t(menuOpen ? 'Close navigation menu' : 'Open navigation menu')} onClick={() => setMenuOpen(!menuOpen)} className="material-symbols-outlined rounded-lg p-2 text-on-surface-variant transition hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden">
            {menuOpen ? 'close' : 'menu'}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-primary/10 bg-surface px-5 pb-5 pt-3 shadow-lg lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <Link aria-current={isCurrent('/') ? 'page' : undefined} className={navLinkClass('/')} to="/" onClick={closeMenu}>{t('Home')}</Link>
            <Link aria-current={location.pathname === '/courses' ? 'page' : undefined} className={navLinkClass('/courses')} to="/courses" onClick={closeMenu}>{t('Courses')}</Link>
            <Link aria-current={isResourcesPage ? 'page' : undefined} className={navLinkClass('/resources')} to="/resources" onClick={closeMenu}>{t('Resources')}</Link>
            <Link aria-current={location.pathname === '/teachers' ? 'page' : undefined} className={navLinkClass('/teachers')} to="/teachers" onClick={closeMenu}>{t('Teachers')}</Link>
            {account ? (
              <>
                <Link to={portalPath} onClick={closeMenu} className="mt-2 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-bold text-on-primary">{portalLabel}</Link>
                <button type="button" onClick={() => { onSignOut(); closeMenu(); }} className="inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm font-bold text-on-surface-variant hover:bg-surface-container-low">{t('Sign out')}</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu} className="mt-2 inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/20 px-5 py-3 text-sm font-bold text-on-surface">{t('Sign in')}</Link>
                <Link to="/courses" onClick={closeMenu} className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-bold text-on-primary">{t('Explore courses')}</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
