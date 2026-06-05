import { Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

interface MovieCardProps {
  image: string;
  title: string;
  subtitle: string;
  badge?: {
    text: string;
    variant: "green" | "teal" | "orange" | "red";
  };
}

const badgeStyles = {
  green: "bg-badge-green text-primary-foreground",
  teal: "bg-badge-teal text-background",
  orange: "bg-badge-orange text-background",
  red: "bg-badge-red text-primary-foreground",
};

export function MovieCard({ image, title, subtitle, badge }: MovieCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to="/watch/$id"
      params={{ id: title }}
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

        {/* Bottom gradient for text readability */}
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

        {/* Title overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="truncate text-sm font-bold text-white drop-shadow-md">{title}</h3>
          <p className="truncate text-xs text-white/70">{subtitle}</p>
        </div>
      </div>
    </Link>
  );
}

