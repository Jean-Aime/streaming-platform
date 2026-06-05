import { useState } from "react";
import { cn } from "@/lib/utils";
import { tabs, type TabKey } from "@/lib/movie-data";

interface TabNavigationProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

export function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  return (
    <div className="flex items-center gap-8 border-b border-border px-2">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onTabChange(tab.key)}
          className={cn(
            "relative pb-3 text-sm font-medium transition-colors",
            activeTab === tab.key
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {tab.label}
          {activeTab === tab.key && (
            <span className="absolute bottom-0 left-0 h-0.5 w-full bg-primary" />
          )}
        </button>
      ))}
    </div>
  );
}
