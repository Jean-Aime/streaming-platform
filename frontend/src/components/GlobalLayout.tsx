import { ReactNode } from 'react';
import { ResponsiveHeader } from './ResponsiveHeader';
import { useI18n } from '@/lib/i18n/context';

interface GlobalLayoutProps {
  children: ReactNode;
  showHeader?: boolean;
  showSearch?: boolean;
}

/**
 * Global layout wrapper for all pages
 * Ensures consistent header, language switching, and responsive design across the entire site
 */
export function GlobalLayout({
  children,
  showHeader = true,
  showSearch = true,
}: GlobalLayoutProps) {
  const { language } = useI18n();

  return (
    <div className="min-h-screen bg-background" lang={language}>
      {/* Global Header with Language Switcher */}
      {showHeader && <ResponsiveHeader showSearch={showSearch} />}

      {/* Page Content */}
      <div className="w-full">
        {children}
      </div>
    </div>
  );
}
