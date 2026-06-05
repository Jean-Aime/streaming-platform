import { Play, Plus } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

export function HeroBanner() {
  return (
    <section className="relative h-[70vh] min-h-[520px] w-full overflow-hidden">
      {/* Background Image */}
      <img
        src={heroBanner}
        alt="Featured movie"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 gradient-overlay" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-end px-8 pb-20 pt-24 md:px-16">
        <div className="max-w-2xl">
          {/* Director / Subtitle */}
          <p className="mb-2 text-xs font-medium tracking-[0.4em] text-primary/90 uppercase">
            Lee Cronin&apos;s
          </p>

          {/* Title */}
          <h1 className="mb-4 text-6xl font-black tracking-[0.15em] text-foreground md:text-8xl"
            style={{ fontFamily: "'Times New Roman', Georgia, serif", letterSpacing: "0.2em" }}
          >
            THE MUMMY
          </h1>

          {/* Meta Info */}
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
            <span className="text-foreground/90 font-medium">02:21:33</span>
            <span className="text-muted-foreground">|</span>
            <span className="rounded-md border border-border/60 px-2.5 py-0.5 text-xs font-medium text-foreground/90">
              Horror
            </span>
            <span className="text-muted-foreground">|</span>
            <span className="text-foreground/90 font-medium">2026</span>
            <span className="rounded-full bg-primary/90 px-3 py-0.5 text-xs font-semibold text-primary-foreground">
              Siniya
            </span>
          </div>

          {/* Description */}
          <p className="mb-8 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            The young daughter of a journalist disappears into the desert without a trace.
            Eight years later, the broken family is shocked when she is returned to them,
            as what should be a joyful reunion turns into a living nightmare.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3">
            <button className="inline-flex items-center gap-2.5 rounded-xl bg-primary px-7 py-3 text-sm font-bold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 active:scale-95">
              <Play className="h-4 w-4 fill-current" />
              Yirebe
            </button>
            <button className="inline-flex items-center gap-2.5 rounded-xl bg-white/10 px-7 py-3 text-sm font-bold text-foreground backdrop-blur-sm transition-all hover:bg-white/20 active:scale-95">
              <Plus className="h-4 w-4" />
              Yirebe Nyuma
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

