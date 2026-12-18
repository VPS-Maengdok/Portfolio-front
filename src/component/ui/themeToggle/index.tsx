'use client';

import { useTheme } from '@/app/hooks/useTheme';
import { useI18n } from '@/i18n/i18nContext';
import type { ThemePreference } from '@/lib/theme';

const OPTIONS: ThemePreference[] = ['dark', 'light', 'system'];

export default function ThemeToggle() {
  const { preference, setTheme } = useTheme();
  const { t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t('theme.label')}
      className="inline-flex rounded-md border border-border-strong p-0.5"
    >
      {OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={preference === option}
          onClick={() => setTheme(option)}
          className="min-h-11 min-w-11 rounded-sm px-3 text-caption font-semibold text-fg transition-colors duration-fast ease-standard hover:bg-surface-raised aria-pressed:bg-accent aria-pressed:text-on-accent"
        >
          {t(`theme.${option}`)}
        </button>
      ))}
    </div>
  );
}
