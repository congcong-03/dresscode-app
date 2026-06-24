import React, { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { changeLanguage } from '../i18n';

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const language = useAppStore((s) => s.language);

  useEffect(() => {
    changeLanguage(language);
  }, [language]);

  return <>{children}</>;
}
