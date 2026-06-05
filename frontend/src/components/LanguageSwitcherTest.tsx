import { useI18n } from '@/lib/i18n/context';

/**
 * Test component to verify language switching functionality
 * Add this to any page to test translations
 */
export function LanguageSwitcherTest() {
  const { language, setLanguage, t, languages } = useI18n();

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-background border border-border rounded-lg p-4 max-w-sm shadow-lg">
      <div className="space-y-3">
        {/* Current Language Display */}
        <div>
          <p className="text-xs text-muted-foreground mb-2">Current Language:</p>
          <p className="text-sm font-bold">
            {languages[language].flag} {languages[language].name} ({language})
          </p>
        </div>

        {/* Language Buttons */}
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(languages).map(([lang, { name, flag }]) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang as any)}
              className={`px-3 py-2 rounded text-xs font-medium transition-colors ${
                language === lang
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted hover:bg-accent'
              }`}
            >
              {flag} {name}
            </button>
          ))}
        </div>

        {/* Translation Test Examples */}
        <div className="border-t border-border pt-3">
          <p className="text-xs text-muted-foreground mb-2">Translation Examples:</p>
          <div className="space-y-1 text-xs">
            <p><span className="font-medium">Home:</span> {t('nav.home')}</p>
            <p><span className="font-medium">Movies:</span> {t('nav.movies')}</p>
            <p><span className="font-medium">Play:</span> {t('btn.play')}</p>
            <p><span className="font-medium">Loading:</span> {t('common.loading')}</p>
          </div>
        </div>

        {/* LocalStorage Info */}
        <div className="border-t border-border pt-3 text-xs">
          <p className="text-muted-foreground">
            💾 Language saved to LocalStorage
          </p>
          <p className="text-muted-foreground mt-1">
            🌐 HTML lang attribute: {typeof document !== 'undefined' ? document.documentElement.lang : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  );
}
