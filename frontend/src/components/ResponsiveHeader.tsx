import { useState } from 'react';
import { Menu, X, Search, User } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { LanguageSwitcher } from './LanguageSwitcher';

interface ResponsiveHeaderProps {
  onMenuClick?: () => void;
  showSearch?: boolean;
  onSearch?: (query: string) => void;
}

export function ResponsiveHeader({
  onMenuClick,
  showSearch = true,
  onSearch,
}: ResponsiveHeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 md:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-lg md:text-xl text-foreground">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
            S
          </div>
          <span className="hidden sm:inline">Streaming</span>
        </Link>

        {/* Search Bar - Desktop */}
        {showSearch && (
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-muted text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Search size={18} />
              </button>
            </div>
          </form>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Search Button - Mobile */}
          {showSearch && (
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="md:hidden p-2 hover:bg-accent rounded-lg transition-colors"
              aria-label="Search"
            >
              {searchOpen ? <X size={20} /> : <Search size={20} />}
            </button>
          )}

          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* User Menu */}
          <button className="p-2 hover:bg-accent rounded-lg transition-colors">
            <User size={20} />
          </button>

          {/* Menu Button - Mobile */}
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      {showSearch && searchOpen && (
        <form onSubmit={handleSearch} className="md:hidden border-t border-border px-4 py-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-muted text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              autoFocus
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Search size={18} />
            </button>
          </div>
        </form>
      )}
    </header>
  );
}
