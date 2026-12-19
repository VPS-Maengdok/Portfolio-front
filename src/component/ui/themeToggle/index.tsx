'use client';

import { useTheme } from '@/app/hooks/useTheme';
import { useI18n } from '@/i18n/i18nContext';
import type { ThemePreference } from '@/lib/theme';
import './style.css';

const OPTIONS: ThemePreference[] = ['dark', 'light', 'system'];

export default function ThemeToggle() {
  const { preference, setTheme } = useTheme();
  const { t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t('theme.label')}
      className="theme-toggle"
    >
      {OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={preference === option}
          onClick={() => setTheme(option)}
        >
          {t(`theme.${option}`)}
        </button>
      ))}
    </div>
  );
}
