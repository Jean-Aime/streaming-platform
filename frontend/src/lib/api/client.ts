const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:3000/api';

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

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
    this.loadToken();
  }

  private loadToken() {
    const auth = localStorage.getItem('auth');
    if (auth) {
      try {
        const { token } = JSON.parse(auth);
        this.token = token;
      } catch (e) {
        console.error('Failed to load token from storage');
      }
    }
  }

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('auth', JSON.stringify({ token }));
    }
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
      throw {
        status: 500,
        message: 'Failed to parse response',
      };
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

// Movie API
export const movieApi = {
  getAll: () => apiClient.get('/movies'),
  getById: (id: string) => apiClient.get(`/movies/${id}`),
  search: (query: string) => apiClient.get(`/movies/search?q=${query}`),
  getByGenre: (genre: string) => apiClient.get(`/movies/genre/${genre}`),
};

// User API
export const userApi = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (data: unknown) => apiClient.put('/users/profile', data),
  getWatchlist: () => apiClient.get('/users/watchlist'),
  addToWatchlist: (movieId: string) => apiClient.post('/users/watchlist', { movieId }),
  removeFromWatchlist: (movieId: string) => apiClient.delete(`/users/watchlist/${movieId}`),
};

// Review API
export const reviewApi = {
  getByMovie: (movieId: string) => apiClient.get(`/reviews/movie/${movieId}`),
  create: (data: unknown) => apiClient.post('/reviews', data),
  update: (id: string, data: unknown) => apiClient.put(`/reviews/${id}`, data),
  delete: (id: string) => apiClient.delete(`/reviews/${id}`),
  markHelpful: (id: string) => apiClient.post(`/reviews/${id}/helpful`),
};

// Admin API
export const adminApi = {
  getStats: () => apiClient.get('/admin/stats'),
  getUsers: () => apiClient.get('/admin/users'),
  getMovies: () => apiClient.get('/admin/movies'),
  createMovie: (data: unknown) => apiClient.post('/admin/movies', data),
  updateMovie: (id: string, data: unknown) => apiClient.put(`/admin/movies/${id}`, data),
  deleteMovie: (id: string) => apiClient.delete(`/admin/movies/${id}`),
};
