'use client';

/**
 * App Providers Component
 * 앱에 필요한 Context Provider들을 래핑
 */

import React, { ReactNode } from 'react';
import { ThemeProvider } from '@/components/theme';
import { LocaleProvider } from '@/contexts/LocaleContext';
import { UserPreferencesProvider } from '@/contexts/UserPreferencesContext';

// i18n 초기화
import '@/lib/i18n';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <UserPreferencesProvider>
          {children}
        </UserPreferencesProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}

export default Providers;
