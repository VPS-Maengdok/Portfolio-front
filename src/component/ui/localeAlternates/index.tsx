'use client';

import {
  clearLocalePaths,
  LocalePaths,
  setLocalePaths,
} from '@/app/utils/localeAlternates/store';
import { useEffect } from 'react';

type LocaleAlternatesProps = {
  paths: LocalePaths;
};

export default function LocaleAlternates({ paths }: LocaleAlternatesProps) {
  const key = JSON.stringify(paths);

  useEffect(() => {
    const value = JSON.parse(key) as LocalePaths;
    setLocalePaths(value);
    return () => clearLocalePaths(value);
  }, [key]);

  return null;
}
