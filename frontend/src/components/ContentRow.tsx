import { ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { MovieCard } from "./MovieCard";
import { cn } from "@/lib/utils";

interface ContentItem {
  image: string;
  title: string;
  subtitle: string;
  /** Real database ID — enables deep-linking to /movie/:id or /series/:id */
  contentId?: string;
  contentType?: "movie" | "series";
  badge?: {
    text: string;
    variant: "green" | "teal" | "orange" | "red";
  };
}

interface ContentRowProps {
  title: string;
  items: ContentItem[];
}

export function ContentRow({ title, items }: ContentRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "right" ? 600 : -600,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };

  return (
    <section className="relative mb-8">
      <div className="mb-4 flex items-center justify-between px-2">
        <h2 className="text-xl font-bold text-foreground">{title}</h2>
      </div>

      <div className="group relative">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-background to-transparent" />

        <button
          onClick={() => scroll("right")}
          className={cn(
            "absolute right-0 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-surface text-foreground opacity-0 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-muted group-hover:opacity-100",
            !canScrollRight && "hidden"
          )}
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="scrollbar-hide flex gap-4 overflow-x-auto px-2 pb-2"
        >
          {items.map((item, idx) => (
            <MovieCard
              key={`${title}-${idx}`}
              image={item.image}
              title={item.title}
              subtitle={item.subtitle}
              badge={item.badge}
              contentId={item.contentId}
              contentType={item.contentType}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
