import { cn } from "@/lib/utils";
import { type TabKey } from "@/lib/movie-data";
import { useI18n } from "@/lib/i18n/context";

interface TabNavigationProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

const tabConfig: { key: TabKey; labelKey: string }[] = [
  { key: "all", labelKey: "tab.all" },
  { key: "movies", labelKey: "tab.movies" },
  { key: "series", labelKey: "tab.series" },
];

export function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const { t } = useI18n();

  return (
    <div className="flex items-center gap-8 border-b border-border px-2">
      {tabConfig.map((tab) => (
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
          {t(tab.labelKey)}
          {activeTab === tab.key && (
            <span className="absolute bottom-0 left-0 h-0.5 w-full bg-primary" />
          )}
        </button>
      ))}
    </div>
  );
}
