import { Play, Plus } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

export function HeroBanner() {
  return (
    <section className="relative w-full h-[45vh] md:h-[55vh] lg:h-[65vh] min-h-[350px] overflow-hidden bg-background">
      {/* Background Image - Full width, full height */}
      <img
        src={heroBanner}
        alt="Featured movie"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark Gradient Overlay - Left to right */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
      
      {/* Content Container - Positioned absolutely, no extra space */}
      <div className="absolute inset-0 flex items-center">
        <div className="w-full md:w-1/2 px-4 sm:px-6 md:px-8 lg:px-12 ml-0">
          <div className="space-y-3 sm:space-y-4 md:space-y-5">
            {/* Director / Subtitle */}
            <p className="text-xs sm:text-xs md:text-sm font-medium tracking-[0.3em] text-primary/90 uppercase">
              Lee Cronin&apos;s
            </p>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white"
              style={{ fontFamily: "'Times New Roman', Georgia, serif" }}
            >
              THE MUMMY
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <span className="text-white/90 font-medium">02:21:33</span>
              <span className="text-white/50">|</span>
              <span className="rounded border border-white/30 px-2 py-0.5 text-xs font-medium text-white/90">
                Horror
              </span>
              <span className="text-white/50">|</span>
              <span className="text-white/90 font-medium">2026</span>
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-white">
                Siniya
              </span>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm leading-relaxed text-white/80 max-w-md">
              The young daughter of a journalist disappears into the desert without a trace.
              Eight years later, the broken family is shocked when she is returned to them,
              as what should be a joyful reunion turns into a living nightmare.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-2 sm:gap-3 pt-2">
              <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/40 active:scale-95">
                <Play className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-current" />
                Yirebe
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg bg-white/20 px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/30 active:scale-95">
                <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Yirebe Nyuma
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

