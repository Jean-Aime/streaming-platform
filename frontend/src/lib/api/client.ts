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

class ApiClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string = API_URL) {
    this.baseUrl = baseUrl;
    // Token is set externally by AuthProvider via setToken()
    // Do NOT read from localStorage here — auth-context owns that
  }

  setToken(token: string | null) {
    this.token = token;
  }

  getToken(): string | null {
    return this.token;
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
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
    apiClient.get(`/movies/search?q=${query}&skip=${skip}&take=${take}`),
  getByGenre: (genreId: string, skip = 0, take = 20) => 
    apiClient.get(`/movies/genre/${genreId}?skip=${skip}&take=${take}`),
};

// Series API
export const seriesApi = {
  getAll: (skip = 0, take = 20) =>
    apiClient.get<any>(`/series?skip=${skip}&take=${take}`),
  getById: (id: string) =>
    apiClient.get<any>(`/series/${id}`),
  getTrending: (limit = 10) =>
    apiClient.get<any>(`/series/trending?limit=${limit}`),
  getNewReleases: (limit = 10) =>
    apiClient.get<any>(`/series/new-releases?limit=${limit}`),
  search: (query: string, skip = 0, take = 20) =>
    apiClient.get<any>(`/series/search?q=${encodeURIComponent(query)}&skip=${skip}&take=${take}`),
  getSeasons: (id: string) =>
    apiClient.get<any>(`/series/${id}/seasons`),
  getEpisodesBySeason: (id: string, seasonNumber: number) =>
    apiClient.get<any>(`/series/${id}/seasons/${seasonNumber}/episodes`),
  // Admin
  create: (data: any) =>
    apiClient.post<any>('/admin/series', data),
  update: (id: string, data: any) =>
    apiClient.put<any>(`/admin/series/${id}`, data),
  delete: (id: string) =>
    apiClient.delete<any>(`/admin/series/${id}`),
  publish: (id: string) =>
    apiClient.post<any>(`/admin/series/${id}/publish`, {}),
  unpublish: (id: string) =>
    apiClient.post<any>(`/admin/series/${id}/unpublish`, {}),
  // Seasons
  createSeason: (seriesId: string, data: any) =>
    apiClient.post<any>(`/admin/series/${seriesId}/seasons`, data),
  updateSeason: (seriesId: string, seasonId: string, data: any) =>
    apiClient.put<any>(`/admin/series/${seriesId}/seasons/${seasonId}`, data),
  deleteSeason: (seriesId: string, seasonId: string) =>
    apiClient.delete<any>(`/admin/series/${seriesId}/seasons/${seasonId}`),
  // Episodes
  createEpisode: (seriesId: string, data: any) =>
    apiClient.post<any>(`/admin/series/${seriesId}/episodes`, data),
  updateEpisode: (seriesId: string, episodeId: string, data: any) =>
    apiClient.put<any>(`/admin/series/${seriesId}/episodes/${episodeId}`, data),
  deleteEpisode: (seriesId: string, episodeId: string) =>
    apiClient.delete<any>(`/admin/series/${seriesId}/episodes/${episodeId}`),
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

// Upload API — multipart/form-data (file from device)
export interface UploadResult {
  url: string;
  filename: string;
  originalName: string;
  size: number;
  mimetype: string;
  hlsUrl?: string;
}

/**
 * Upload a single image file (poster / banner / thumbnail).
 * Returns the public URL served by the backend.
 */
export async function uploadImage(file: File, type: 'poster' | 'banner' | 'image' = 'image'): Promise<UploadResult> {
  const token = apiClient.getToken();
  const form = new FormData();
  form.append('file', file);

  const res = await fetch(`${API_BASE_URL}/api/upload/${type}`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as any).message || `Upload failed: ${res.status}`);
  }
  return res.json();
}

/**
 * Upload a video file (MP4, WebM, MKV — up to 2 GB).
 * Returns { url, hlsUrl } that can be stored on the movie record.
 */
export async function uploadVideo(
  file: File,
  onProgress?: (pct: number) => void,
): Promise<UploadResult> {
  const token = apiClient.getToken();

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const form = new FormData();
    form.append('file', file);

    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable) {
        onProgress?.(Math.round((e.loaded / e.total) * 100));
      }
    });

    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          resolve(JSON.parse(xhr.responseText));
        } catch {
          reject(new Error('Invalid response from server'));
        }
      } else {
        try {
          const err = JSON.parse(xhr.responseText);
          reject(new Error(err.message || `Upload failed: ${xhr.status}`));
        } catch {
          reject(new Error(`Upload failed: ${xhr.status}`));
        }
      }
    });

    xhr.addEventListener('error', () => reject(new Error('Network error during upload')));
    xhr.addEventListener('abort', () => reject(new Error('Upload cancelled')));

    xhr.open('POST', `${API_BASE_URL}/api/upload/video`);
    if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    xhr.send(form);
  });
}

/**
 * Upload a trailer video file.
 */
export async function uploadTrailer(
  file: File,
  onProgress?: (pct: number) => void,
): Promise<UploadResult> {
  const token = apiClient.getToken();

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const form = new FormData();
    form.append('file', file);

    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable) {
        onProgress?.(Math.round((e.loaded / e.total) * 100));
      }
    });

    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try { resolve(JSON.parse(xhr.responseText)); }
        catch { reject(new Error('Invalid response from server')); }
      } else {
        try {
          const err = JSON.parse(xhr.responseText);
          reject(new Error(err.message || `Upload failed: ${xhr.status}`));
        } catch { reject(new Error(`Upload failed: ${xhr.status}`)); }
      }
    });

    xhr.addEventListener('error', () => reject(new Error('Network error during upload')));
    xhr.addEventListener('abort', () => reject(new Error('Upload cancelled')));

    xhr.open('POST', `${API_BASE_URL}/api/upload/trailer`);
    if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    xhr.send(form);
  });
}
