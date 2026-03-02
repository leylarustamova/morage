"use client";

import { useState } from "react";
import styles from "./Header.module.scss";

const languages = [
  { code: "AZ", label: "Azərbaycanca" },
  { code: "EN", label: "English" },
  { code: "RU", label: "Русский" },
];

export default function Header() {
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState("AZ");
  const [langOpen, setLangOpen] = useState(false);

  return (
    <header className={`${styles.header} ${isDark ? styles.dark : ""}`}>
      {/* Search */}
      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search for employee, project, report..."
        />
        <kbd className={styles.searchShortcut}>/</kbd>
      </div>

      <div className={styles.actions}>

        {/* Language Switcher - flag pill style */}
        <div className={styles.langWrapper}>
          <button
            className={`${styles.langBtn} ${langOpen ? styles.langBtnOpen : ""}`}
            onClick={() => setLangOpen(!langOpen)}
          >
            <span className={styles.langCode}>{lang}</span>
            <svg
              className={`${styles.chevron} ${langOpen ? styles.chevronOpen : ""}`}
              width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {langOpen && (
            <div className={styles.langDropdown}>
              {languages.map((l) => (
                <button
                  key={l.code}
                  className={`${styles.langOption} ${lang === l.code ? styles.langOptionActive : ""}`}
                  onClick={() => { setLang(l.code); setLangOpen(false); }}
                >
                  <span className={styles.langOptionCode}>{l.code}</span>
                  <span className={styles.langOptionLabel}>{l.label}</span>
                  {lang === l.code && (
                    <svg className={styles.checkIcon} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.divider} />

        {/* Dark/Light Mode - icon only toggle */}
        <button
          className={styles.themeBtn}
          onClick={() => setIsDark(!isDark)}
          title={isDark ? "İşıqlı rejim" : "Qaranlıq rejim"}
        >
          <span className={`${styles.themeIcon} ${isDark ? styles.themeMoonActive : styles.themeSunActive}`}>
            {isDark ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" strokeLinecap="round" />
                <line x1="12" y1="21" x2="12" y2="23" strokeLinecap="round" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" strokeLinecap="round" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" strokeLinecap="round" />
                <line x1="1" y1="12" x2="3" y2="12" strokeLinecap="round" />
                <line x1="21" y1="12" x2="23" y2="12" strokeLinecap="round" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" strokeLinecap="round" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" strokeLinecap="round" />
              </svg>
            )}
          </span>
        </button>

        <div className={styles.divider} />

        {/* Avatar — round, initials only */}
        <button className={styles.avatarBtn} title="Leyla Rahimova">
          <div className={styles.avatar}>LR</div>
        </button>
      </div>
    </header>
  );
}