import { Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

interface MovieCardProps {
  image: string;
  title: string;
  subtitle: string;
  /** Real database ID — if provided, links to /movie/:id or /series/:id */
  contentId?: string;
  contentType?: "movie" | "series";
  badge?: {
    text: string;
    variant: "green" | "teal" | "orange" | "red";
  };
}

const badgeStyles = {
  green:  "bg-badge-green text-primary-foreground",
  teal:   "bg-badge-teal text-background",
  orange: "bg-badge-orange text-background",
  red:    "bg-badge-red text-primary-foreground",
};

export function MovieCard({ image, title, subtitle, badge, contentId, contentType }: MovieCardProps) {
  const [hovered, setHovered] = useState(false);

  // Determine the correct link destination
  // - If we have a real DB id + type → go to /movie/$id or /series/$id
  // - Otherwise fall back to the legacy /watch/$id (title-based) route
  const isRealId = contentId && /^[a-z0-9]{20,}$/i.test(contentId);

  const linkTo  = isRealId
    ? (contentType === "series" ? "/series/$id" : "/movie/$id")
    : "/watch/$id";
  const linkParams = isRealId
    ? { id: contentId }
    : { id: encodeURIComponent(title) };

  return (
    <Link
      to={linkTo as any}
      params={linkParams as any}
      className="group relative flex-shrink-0 cursor-pointer"
      style={{ width: "200px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-card">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className={cn(
            "h-full w-full object-cover transition-transform duration-500",
            hovered && "scale-110"
          )}
        />

        {/* Bottom gradient */}
        <div className="absolute inset-0 card-gradient" />

        {/* Hover Overlay */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-overlay transition-opacity duration-300",
            hovered ? "opacity-100" : "opacity-0"
          )}
        >
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-foreground backdrop-blur-sm transition-all hover:scale-110 hover:bg-white/30">
            <Plus className="h-5 w-5" />
          </button>
        </div>

        {/* Badge */}
        {badge && (
          <span
            className={cn(
              "absolute left-2.5 top-2.5 rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-wide",
              badgeStyles[badge.variant]
            )}
          >
            {badge.text}
          </span>
        )}

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="truncate text-sm font-bold text-white drop-shadow-md">{title}</h3>
          <p className="truncate text-xs text-white/70">{subtitle}</p>
        </div>
      </div>
    </Link>
  );
}
