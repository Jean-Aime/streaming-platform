const API_BASE_URL = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}`
  : 'http://localhost:3000';

const API_URL = `${API_BASE_URL}/api`;

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiError {
  status: number;
  message: string;
  data?: unknown;
}

const AUTH_STORAGE_KEY = 'auth';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = API_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Always read the token from storage so it stays in sync with the auth
   * context across the lifetime of the app (login/logout/refresh).
   */
  getToken(): string | null {
    if (typeof localStorage === 'undefined') return null;
    const auth = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!auth) return null;
    try {
      const parsed = JSON.parse(auth);
      return parsed.token ?? null;
    } catch {
      return null;
    }
  }

  setToken(token: string | null) {
    if (typeof localStorage === 'undefined') return;
    if (!token) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return;
    }
    // Merge with any existing stored auth (e.g. the user object) so we don't
    // clobber it.
    let existing: Record<string, unknown> = {};
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw) {
      try {
        existing = JSON.parse(raw);
      } catch {
        existing = {};
      }
    }
    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({ ...existing, token }),
    );
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      // Token expired or invalid — clear stored auth so the app reflects it.
      if (response.status === 401 && typeof localStorage !== 'undefined') {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }

      const error: ApiError = {
        status: response.status,
        message: `HTTP ${response.status}`,
      };

      try {
        const data = await response.json();
        error.data = data;
        error.message = data.message || error.message;
      } catch (e) {
        // Response is not JSON
      }

      throw error;
    }

    try {
      return await response.json();
    } catch (e) {
      return {} as T;
    }
  }

  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'GET',
      headers: this.getHeaders(),
    });
    return this.handleResponse<T>(response);
  }

  async post<T>(endpoint: string, data?: unknown): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: data ? JSON.stringify(data) : undefined,
    });
    return this.handleResponse<T>(response);
  }

  async put<T>(endpoint: string, data?: unknown): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: data ? JSON.stringify(data) : undefined,
    });
    return this.handleResponse<T>(response);
  }

  async patch<T>(endpoint: string, data?: unknown): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: data ? JSON.stringify(data) : undefined,
    });
    return this.handleResponse<T>(response);
  }

  async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<T>(response);
  }
}

export const apiClient = new ApiClient();

// Auth API
export const authApi = {
  login: (email: string, password: string) => 
    apiClient.post<{ token: string; id: string; email: string; username: string; role: string }>('/auth/login', { email, password }),
  register: (data: { email: string; username: string; password: string; firstName?: string; lastName?: string }) => 
    apiClient.post<{ token: string; id: string; email: string; username: string }>('/auth/register', data),
  me: () => 
    apiClient.get<{ id: string; email: string; username: string; firstName?: string; lastName?: string; role: string }>('/auth/me'),
  refresh: () => 
    apiClient.post<{ token: string }>('/auth/refresh'),
};

// Movie API
export const movieApi = {
  getAll: (skip = 0, take = 20) => 
    apiClient.get<{ movies: any[]; total: number; skip: number; take: number }>(`/movies?skip=${skip}&take=${take}`),
  getById: (id: string) => 
    apiClient.get(`/movies/${id}`),
  getTrending: (limit = 10) => 
    apiClient.get(`/movies/trending?limit=${limit}`),
  getNewReleases: (limit = 10) => 
    apiClient.get(`/movies/new-releases?limit=${limit}`),
  search: (query: string, skip = 0, take = 20) => 
    apiClient.get(`/movies/search?q=${encodeURIComponent(query)}&skip=${skip}&take=${take}`),
  getByGenre: (genreId: string, skip = 0, take = 20) => 
    apiClient.get(`/movies/genre/${encodeURIComponent(genreId)}?skip=${skip}&take=${take}`),
};

// Series API
export const seriesApi = {
  getAll: (skip = 0, take = 20) => 
    apiClient.get(`/series?skip=${skip}&take=${take}`),
  getById: (id: string) => 
    apiClient.get(`/series/${id}`),
  getTrending: (limit = 10) => 
    apiClient.get(`/series/trending?limit=${limit}`),
};

// Genre API
export const genreApi = {
  getAll: () => 
    apiClient.get('/genres'),
  getById: (id: string) => 
    apiClient.get(`/genres/${id}`),
};

// Watchlist API
export const watchlistApi = {
  getAll: (skip = 0, take = 20) => 
    apiClient.get(`/watchlist?skip=${skip}&take=${take}`),
  add: (movieId: string) => 
    apiClient.post('/watchlist', { movieId }),
  remove: (movieId: string) => 
    apiClient.delete(`/watchlist/${movieId}`),
  check: (movieId: string) => 
    apiClient.get(`/watchlist/check/${movieId}`),
};

// Watch History API
export const watchHistoryApi = {
  getAll: (skip = 0, take = 20) => 
    apiClient.get(`/watch-history?skip=${skip}&take=${take}`),
  add: (data: { movieId: string; progress: number; duration: number }) => 
    apiClient.post('/watch-history', data),
  getContinueWatching: (limit = 10) => 
    apiClient.get(`/watch-history/continue-watching?limit=${limit}`),
};

// Rating API
export const ratingApi = {
  rate: (movieId: string, rating: number) => 
    apiClient.post('/ratings', { movieId, rating }),
  getMovieRatings: (movieId: string) => 
    apiClient.get(`/ratings/movie/${movieId}`),
  getUserRating: (movieId: string) => 
    apiClient.get(`/ratings/user/${movieId}`),
};

// Comment API
export const commentApi = {
  getByMovie: (movieId: string) => 
    apiClient.get(`/comments/movie/${movieId}`),
  create: (data: { movieId: string; content: string }) => 
    apiClient.post('/comments', data),
  delete: (id: string) => 
    apiClient.delete(`/comments/${id}`),
};

// Review API
export const reviewApi = {
  getByMovie: (movieId: string) => 
    apiClient.get(`/reviews/movie/${movieId}`),
  create: (data: { movieId: string; rating: number; title: string; content: string }) => 
    apiClient.post('/reviews', data),
  update: (id: string, data: { rating?: number; title?: string; content?: string }) => 
    apiClient.put(`/reviews/${id}`, data),
  delete: (id: string) => 
    apiClient.delete(`/reviews/${id}`),
  markHelpful: (id: string) => 
    apiClient.post(`/reviews/${id}/helpful`, {}),
};

// Notification API
export const notificationApi = {
  getAll: (skip = 0, take = 20) => 
    apiClient.get(`/notifications?skip=${skip}&take=${take}`),
  getUnreadCount: () => 
    apiClient.get('/notifications/unread-count'),
  markAsRead: (id: string) => 
    apiClient.put(`/notifications/${id}/read`, {}),
  markAllAsRead: () => 
    apiClient.post('/notifications/mark-all-read', {}),
};

// Admin API
export const adminApi = {
  getStats: () => 
    apiClient.get('/admin/stats'),
  getDashboard: () => 
    apiClient.get('/admin/dashboard'),
  getUsers: (skip = 0, take = 20) => 
    apiClient.get(`/admin/users?skip=${skip}&take=${take}`),
  getMovies: (skip = 0, take = 20) => 
    apiClient.get(`/admin/movies?skip=${skip}&take=${take}`),
  createMovie: (data: any) => 
    apiClient.post('/admin/movies', data),
  updateMovie: (id: string, data: any) => 
    apiClient.put(`/admin/movies/${id}`, data),
  deleteMovie: (id: string) => 
    apiClient.delete(`/admin/movies/${id}`),
  banUser: (id: string) => 
    apiClient.post(`/admin/users/${id}/ban`, {}),
  unbanUser: (id: string) => 
    apiClient.post(`/admin/users/${id}/unban`, {}),
};

// Social API
export const socialApi = {
  follow: (userId: string) =>
    apiClient.post(`/social/follow/${encodeURIComponent(userId)}`, {}),
  unfollow: (userId: string) =>
    apiClient.delete(`/social/follow/${encodeURIComponent(userId)}`),
  getFollowers: () => apiClient.get('/social/followers'),
  getFollowing: () => apiClient.get('/social/following'),
  share: (data: { movieId: string; platform: string; message?: string }) =>
    apiClient.post('/social/share', data),
};
