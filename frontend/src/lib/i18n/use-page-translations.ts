import { useI18n } from './context';
import { getMovieTranslation } from './movie-translations';

/**
 * Comprehensive hook for all page translations
 * Handles UI text, movie descriptions, and all content across the site
 */
export function usePageTranslations() {
  const { language, t } = useI18n();

  return {
    // Navigation
    nav: {
      home: t('nav.home'),
      search: t('nav.search'),
      movies: t('nav.movies'),
      series: t('nav.series'),
      genres: t('nav.genres'),
      watchlist: t('nav.watchlist'),
      alerts: t('nav.alerts'),
      messages: t('nav.messages'),
      profile: t('nav.profile'),
      admin: t('nav.admin'),
      signout: t('nav.signout'),
    },

    // Hero Banner
    hero: {
      director: t('hero.director'),
      title: t('hero.title'),
      genre: t('hero.genre'),
      year: t('hero.year'),
      label: t('hero.label'),
      description: t('hero.description'),
      play: t('hero.play'),
      addWatchlist: t('hero.addWatchlist'),
    },

    // Tabs
    tabs: {
      all: t('tab.all'),
      movies: t('tab.movies'),
      series: t('tab.series'),
    },

    // Content Sections
    content: {
      featured: t('content.featured'),
      mostPopular: t('content.mostPopular'),
      newReleases: t('content.newReleases'),
      comingSoon: t('content.comingSoon'),
      moviesAndSeries: t('content.moviesAndSeries'),
      topRated: t('content.topRated'),
      trending: t('content.trending'),
    },

    // Buttons
    buttons: {
      watchNow: t('btn.watchNow'),
      addToWatchlist: t('btn.addToWatchlist'),
      removeFromWatchlist: t('btn.removeFromWatchlist'),
      play: t('btn.play'),
      pause: t('btn.pause'),
      mute: t('btn.mute'),
      unmute: t('btn.unmute'),
      fullscreen: t('btn.fullscreen'),
      exitFullscreen: t('btn.exitFullscreen'),
    },

    // Common
    common: {
      loading: t('common.loading'),
      error: t('common.error'),
      success: t('common.success'),
      cancel: t('common.cancel'),
      save: t('common.save'),
      delete: t('common.delete'),
      edit: t('common.edit'),
      close: t('common.close'),
      search: t('common.search'),
      filter: t('common.filter'),
      sort: t('common.sort'),
    },

    // Movie Details
    movie: {
      duration: t('movie.duration'),
      rating: t('movie.rating'),
      releaseDate: t('movie.releaseDate'),
      director: t('movie.director'),
      cast: t('movie.cast'),
      genre: t('movie.genre'),
      language: t('movie.language'),
      subtitles: t('movie.subtitles'),
      synopsis: t('movie.synopsis'),
      reviews: t('movie.reviews'),
      comments: t('movie.comments'),
    },

    // User
    user: {
      profile: t('user.profile'),
      settings: t('user.settings'),
      logout: t('user.logout'),
      login: t('user.login'),
      register: t('user.register'),
      email: t('user.email'),
      password: t('user.password'),
      username: t('user.username'),
      firstName: t('user.firstName'),
      lastName: t('user.lastName'),
    },

    // Admin
    admin: {
      dashboard: t('admin.dashboard'),
      users: t('admin.users'),
      movies: t('admin.movies'),
      analytics: t('admin.analytics'),
      settings: t('admin.settings'),
    },

    // Errors
    errors: {
      notFound: t('error.notFound'),
      unauthorized: t('error.unauthorized'),
      serverError: t('error.serverError'),
      tryAgain: t('error.tryAgain'),
      goHome: t('error.goHome'),
    },

    // Movie translations
    getMovieTranslation: (movieId: string) => getMovieTranslation(movieId, language),

    // Current language
    currentLanguage: language,
  };
}
