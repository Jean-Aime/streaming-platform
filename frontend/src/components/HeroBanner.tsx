import { Play, Plus } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import { useI18n } from "@/lib/i18n/context";

export function HeroBanner() {
  const { t } = useI18n();

  return (
    <section className="relative w-full h-[35vh] sm:h-[45vh] md:h-[55vh] lg:h-[65vh] min-h-[280px] overflow-hidden bg-background">
      {/* Background Image - Full width, full height */}
      <img
        src={heroBanner}
        alt={t('hero.title')}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark Gradient Overlay - Left to right */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-transparent" />
      
      {/* Content Container - Positioned absolutely, centered */}
      <div className="absolute inset-0 flex items-center justify-start">
        <div className="w-full sm:w-4/5 md:w-1/2 px-2 sm:px-4 md:px-8 lg:px-12 ml-0 max-w-2xl">
          <div className="space-y-2 sm:space-y-3 md:space-y-4 lg:space-y-5">
            {/* Director / Subtitle */}
            <p className="text-xs sm:text-xs md:text-sm font-medium tracking-[0.3em] text-primary/90 uppercase">
              {t('hero.director')}
            </p>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white"
              style={{ fontFamily: "'Times New Roman', Georgia, serif" }}
            >
              {t('hero.title')}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <span className="text-white/90 font-medium">02:21:33</span>
              <span className="text-white/50">|</span>
              <span className="rounded border border-white/30 px-2 py-0.5 text-xs font-medium text-white/90">
                {t('hero.genre')}
              </span>
              <span className="text-white/50">|</span>
              <span className="text-white/90 font-medium">{t('hero.year')}</span>
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-white">
                {t('hero.label')}
              </span>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm leading-relaxed text-white/80 max-w-md">
              {t('hero.description')}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-2 sm:gap-3 pt-2">
              <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/40 active:scale-95">
                <Play className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-current" />
                {t('hero.play')}
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg bg-white/20 px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/30 active:scale-95">
                <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {t('hero.addWatchlist')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

