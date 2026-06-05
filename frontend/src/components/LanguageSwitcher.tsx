import { useState } from 'react';
import { Globe } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';

export function LanguageSwitcher() {
  const { language, setLanguage, languages } = useI18n();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-accent transition-colors"
        aria-label="Change language"
        title="Change language"
      >
        <Globe size={18} />
        <span className="text-sm font-medium hidden sm:inline">
          {languages[language].flag} {languages[language].name}
        </span>
        <span className="text-sm font-medium sm:hidden">
          {languages[language].flag}
        </span>
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown Menu */}
          <div className="absolute right-0 top-full mt-2 z-50 bg-background border border-border rounded-lg shadow-lg overflow-hidden min-w-[200px]">
            {Object.entries(languages).map(([lang, { name, flag }]) => (
              <button
                key={lang}
                onClick={() => {
                  setLanguage(lang as any);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 flex items-center gap-2 transition-colors ${
                  language === lang
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-accent'
                }`}
              >
                <span className="text-lg">{flag}</span>
                <span className="font-medium">{name}</span>
                {language === lang && (
                  <span className="ml-auto text-sm">✓</span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
