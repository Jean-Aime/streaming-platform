import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  RefreshCw,
  Loader2,
  Film,
  X,
  AlertCircle,
  CheckCircle,
  Calendar,
  Clock,
  Users,
  TrendingUp,
} from "lucide-react";
import { useState, useEffect } from "react";
import { apiClient } from "@/lib/api/client";
import { requireAdminAuth } from "@/lib/auth/admin-guard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/content")({
  beforeLoad: async () => {
    await requireAdminAuth();
  },
  head: () => ({
    meta: [{ title: "Content Library — Admin" }],
  }),
  component: AdminContent,
});

interface AdminMovie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  bannerUrl: string;
  trailerUrl?: string;
  director: string;
  duration: number;
  releaseDate: string;
  rating: number;
  views: number;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED" | "COMING_SOON";
  genre?: Array<{ id: string; name: string }>;
  createdAt: string;
  cast?: string[];
  language?: string;
}

interface FormData {
  title: string;
  description: string;
  posterUrl: string;
  bannerUrl: string;
  trailerUrl: string;
  director: string;
  duration: number;
  releaseDate: string;
  cast: string;
  language: string;
}

interface ModalState {
  isOpen: boolean;
  type: "create" | "edit" | "delete" | null;
  movieId?: string;
}

function AdminContent() {
  const [movies, setMovies] = useState<AdminMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [total, setTotal] = useState(0);
  const [actionId, setActionId] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalState>({ isOpen: false, type: null });
  const [formData, setFormData] = useState<FormData>({
    title: "",
    description: "",
    posterUrl: "",
    bannerUrl: "",
    trailerUrl: "",
    director: "",
    duration: 0,
    releaseDate: "",
    cast: "",
    language: "en",
  });
  const [sortBy, setSortBy] = useState<"date" | "views" | "title">("date");
  const [filterStatus, setFilterStatus] = useState<"ALL" | AdminMovie["status"]>("ALL");

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.get<any>("/admin/movies?skip=0&take=100");
      const list = data?.movies ?? (Array.isArray(data) ? data : []);
      setMovies(list);
      setTotal(data?.total ?? list.length);
    } catch {
      setError("Could not load content. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreateModal = () => {
    setFormData({
      title: "",
      description: "",
      posterUrl: "",
      bannerUrl: "",
      trailerUrl: "",
      director: "",
      duration: 0,
      releaseDate: "",
      cast: "",
      language: "en",
    });
    setModal({ isOpen: true, type: "create" });
  };

  const handleOpenEditModal = (movie: AdminMovie) => {
    setFormData({
      title: movie.title,
      description: movie.description,
      posterUrl: movie.posterUrl,
      bannerUrl: movie.bannerUrl,
      trailerUrl: movie.trailerUrl || "",
      director: movie.director,
      duration: movie.duration,
      releaseDate: movie.releaseDate,
      cast: movie.cast?.join(", ") || "",
      language: movie.language || "en",
    });
    setModal({ isOpen: true, type: "edit", movieId: movie.id });
  };

  const handleOpenDeleteModal = (movieId: string) => {
    setModal({ isOpen: true, type: "delete", movieId });
  };

  const handleCloseModal = () => {
    setModal({ isOpen: false, type: null });
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "duration" ? parseInt(value) || 0 : value,
    }));
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      setError("Title is required");
      return false;
    }
    if (!formData.description.trim()) {
      setError("Description is required");
      return false;
    }
    if (!formData.posterUrl.trim()) {
      setError("Poster URL is required");
      return false;
    }
    if (!formData.director.trim()) {
      setError("Director is required");
      return false;
    }
    if (formData.duration <= 0) {
      setError("Duration must be greater than 0");
      return false;
    }
    if (!formData.releaseDate) {
      setError("Release date is required");
      return false;
    }
    return true;
  };

  const handleCreateMovie = async () => {
    if (!validateForm()) return;

    setActionId("creating");
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        posterUrl: formData.posterUrl,
        bannerUrl: formData.bannerUrl,
        trailerUrl: formData.trailerUrl || undefined,
        director: formData.director,
        duration: formData.duration,
        releaseDate: formData.releaseDate,
        cast: formData.cast.split(",").map((c) => c.trim()).filter(Boolean),
        language: formData.language,
        genreIds: [],
        categoryIds: [],
      };

      const newMovie = await apiClient.post("/admin/movies", payload);
      setMovies((prev) => [newMovie, ...prev]);
      setTotal((t) => t + 1);
      setSuccess("Movie created successfully!");
      handleCloseModal();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err?.message || "Failed to create movie");
    } finally {
      setActionId(null);
    }
  };

  const handleUpdateMovie = async () => {
    if (!modal.movieId || !validateForm()) return;

    setActionId(modal.movieId);
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        posterUrl: formData.posterUrl,
        bannerUrl: formData.bannerUrl,
        trailerUrl: formData.trailerUrl || undefined,
        director: formData.director,
        duration: formData.duration,
        releaseDate: formData.releaseDate,
        cast: formData.cast.split(",").map((c) => c.trim()).filter(Boolean),
        language: formData.language,
      };

      const updated = await apiClient.put(`/admin/movies/${modal.movieId}`, payload);
      setMovies((prev) =>
        prev.map((m) => (m.id === modal.movieId ? updated : m))
      );
      setSuccess("Movie updated successfully!");
      handleCloseModal();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err?.message || "Failed to update movie");
    } finally {
      setActionId(null);
    }
  };

  const handleDeleteMovie = async () => {
    if (!modal.movieId) return;

    setActionId(modal.movieId);
    try {
      await apiClient.delete(`/admin/movies/${modal.movieId}`);
      setMovies((prev) => prev.filter((m) => m.id !== modal.movieId));
      setTotal((t) => t - 1);
      setSuccess("Movie deleted successfully!");
      handleCloseModal();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err?.message || "Failed to delete movie");
    } finally {
      setActionId(null);
    }
  };

  const handlePublish = async (id: string, currentStatus: string) => {
    setActionId(id);
    try {
      if (currentStatus === "PUBLISHED") {
        await apiClient.post(`/admin/movies/${id}/unpublish`, {});
        setMovies((prev) =>
          prev.map((m) => (m.id === id ? { ...m, status: "DRAFT" } : m))
        );
        setSuccess("Movie unpublished");
      } else {
        await apiClient.post(`/admin/movies/${id}/publish`, {});
        setMovies((prev) =>
          prev.map((m) => (m.id === id ? { ...m, status: "PUBLISHED" } : m))
        );
        setSuccess("Movie published");
      }
      setTimeout(() => setSuccess(null), 2000);
    } catch {
      setError("Failed to update publish status");
    } finally {
      setActionId(null);
    }
  };

  const filtered = movies
    .filter((m) => {
      const matchesSearch =
        m.title.toLowerCase().includes(q.toLowerCase()) ||
        m.director?.toLowerCase().includes(q.toLowerCase());
      const matchesStatus = filterStatus === "ALL" || m.status === filterStatus;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === "date") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === "views") return b.views - a.views;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return 0;
    });

  const statusBadge = (status: AdminMovie["status"]) => {
    const map: Record<string, { bg: string; text: string; label: string }> = {
      PUBLISHED: { bg: "bg-green-500/15", text: "text-green-600", label: "Published" },
      DRAFT: { bg: "bg-yellow-500/15", text: "text-yellow-600", label: "Draft" },
      ARCHIVED: { bg: "bg-orange-500/15", text: "text-orange-600", label: "Archived" },
      COMING_SOON: { bg: "bg-blue-500/15", text: "text-blue-600", label: "Coming Soon" },
    };
    return map[status] ?? { bg: "bg-gray-500/15", text: "text-gray-600", label: status };
  };

  const stats = [
    { label: "Total Content", value: total, icon: Film },
    { label: "Published", value: movies.filter((m) => m.status === "PUBLISHED").length, icon: CheckCircle },
    { label: "Drafts", value: movies.filter((m) => m.status === "DRAFT").length, icon: AlertCircle },
    { label: "Total Views", value: movies.reduce((sum, m) => sum + m.views, 0), icon: TrendingUp },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Content Library</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and organize your streaming content
          </p>
        </div>
        <button
          onClick={handleOpenCreateModal}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Content
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-lg bg-surface p-4 ring-1 ring-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-2xl font-bold text-foreground">{stat.value.toLocaleString()}</p>
                </div>
                <Icon className="h-8 w-8 text-muted-foreground/30" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Alerts */}
      {error && (
        <div className="flex items-start gap-3 rounded-lg border border-destructive/20 bg-destructive/10 p-4">
          <AlertCircle className="h-5 w-5 flex-shrink-0 text-destructive mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-destructive">{error}</p>
          </div>
          <button
            onClick={() => setError(null)}
            className="text-destructive hover:text-destructive/80"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {success && (
        <div className="flex items-start gap-3 rounded-lg border border-green-500/20 bg-green-500/10 p-4">
          <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-600 mt-0.5" />
          <p className="text-sm font-medium text-green-600">{success}</p>
        </div>
      )}

      {/* Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 flex items-center gap-2 rounded-lg bg-surface px-4 py-2.5 ring-1 ring-border focus-within:ring-primary">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search by title or director…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="rounded-lg bg-surface px-3 py-2.5 text-sm font-medium text-foreground ring-1 ring-border hover:bg-accent transition-colors"
          >
            <option value="ALL">All Status</option>
            <option value="PUBLISHED">Published</option>
            <option value="DRAFT">Draft</option>
            <option value="ARCHIVED">Archived</option>
            <option value="COMING_SOON">Coming Soon</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="rounded-lg bg-surface px-3 py-2.5 text-sm font-medium text-foreground ring-1 ring-border hover:bg-accent transition-colors"
          >
            <option value="date">Newest First</option>
            <option value="views">Most Views</option>
            <option value="title">Title (A-Z)</option>
          </select>
          <button
            onClick={fetchMovies}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-surface px-3 py-2.5 text-sm font-medium text-foreground ring-1 ring-border hover:bg-accent transition-colors disabled:opacity-50"
          >
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
          </button>
        </div>
      </div>

      {/* Content Table */}
      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded-lg bg-surface ring-1 ring-border" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-lg bg-surface p-12 text-center ring-1 ring-border">
          <Film className="mx-auto h-12 w-12 text-muted-foreground/30" />
          <p className="mt-4 font-semibold text-foreground">
            {movies.length === 0 ? "No content yet" : "No matches found"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {movies.length === 0
              ? "Start by adding your first movie or series"
              : "Try adjusting your search or filters"}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg bg-surface ring-1 ring-border">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-background/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Content
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground lg:table-cell">
                  Director
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Status
                </th>
                <th className="hidden px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground md:table-cell">
                  Views
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((movie) => {
                const badge = statusBadge(movie.status);
                return (
                  <tr key={movie.id} className="hover:bg-background/40 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-8 flex-shrink-0 overflow-hidden rounded bg-accent">
                          {movie.posterUrl ? (
                            <img
                              src={movie.posterUrl}
                              alt={movie.title}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center">
                              <Film className="h-4 w-4 text-muted-foreground" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-foreground">{movie.title}</p>
                          <p className="truncate text-xs text-muted-foreground">
                            {new Date(movie.releaseDate).getFullYear()}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                      {movie.director}
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", badge.bg, badge.text)}>
                        {badge.label}
                      </span>
                    </td>
                    <td className="hidden px-4 py-3 text-right text-muted-foreground md:table-cell">
                      {movie.views.toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handlePublish(movie.id, movie.status)}
                          disabled={actionId === movie.id}
                          className="p-1.5 rounded hover:bg-accent transition-colors disabled:opacity-50"
                          title={movie.status === "PUBLISHED" ? "Unpublish" : "Publish"}
                        >
                          {actionId === movie.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : movie.status === "PUBLISHED" ? (
                            <Eye className="h-4 w-4 text-green-600" />
                          ) : (
                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                          )}
                        </button>
                        <button
                          onClick={() => handleOpenEditModal(movie)}
                          className="p-1.5 rounded hover:bg-accent transition-colors"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4 text-blue-600" />
                        </button>
                        <button
                          onClick={() => handleOpenDeleteModal(movie.id)}
                          className="p-1.5 rounded hover:bg-accent transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Modals */}
      {modal.isOpen && modal.type === "create" && (
        <ContentFormModal
          title="Add New Content"
          formData={formData}
          onFormChange={handleFormChange}
          onSubmit={handleCreateMovie}
          onClose={handleCloseModal}
          isLoading={actionId === "creating"}
        />
      )}

      {modal.isOpen && modal.type === "edit" && (
        <ContentFormModal
          title="Edit Content"
          formData={formData}
          onFormChange={handleFormChange}
          onSubmit={handleUpdateMovie}
          onClose={handleCloseModal}
          isLoading={actionId === modal.movieId}
        />
      )}

      {modal.isOpen && modal.type === "delete" && (
        <DeleteConfirmModal
          onConfirm={handleDeleteMovie}
          onCancel={handleCloseModal}
          isLoading={actionId === modal.movieId}
        />
      )}
    </div>
  );
}

interface ContentFormModalProps {
  title: string;
  formData: FormData;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onSubmit: () => void;
  onClose: () => void;
  isLoading: boolean;
}

function ContentFormModal({
  title,
  formData,
  onFormChange,
  onSubmit,
  onClose,
  isLoading,
}: ContentFormModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-background p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-accent rounded transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={onFormChange}
                placeholder="Movie or series title"
                className="w-full rounded-lg bg-surface px-3 py-2 text-sm text-foreground ring-1 ring-border focus:outline-none focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Director *
              </label>
              <input
                type="text"
                name="director"
                value={formData.director}
                onChange={onFormChange}
                placeholder="Director name"
                className="w-full rounded-lg bg-surface px-3 py-2 text-sm text-foreground ring-1 ring-border focus:outline-none focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={onFormChange}
              placeholder="Content description"
              rows={3}
              className="w-full rounded-lg bg-surface px-3 py-2 text-sm text-foreground ring-1 ring-border focus:outline-none focus:ring-primary resize-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Poster URL *
              </label>
              <input
                type="url"
                name="posterUrl"
                value={formData.posterUrl}
                onChange={onFormChange}
                placeholder="https://..."
                className="w-full rounded-lg bg-surface px-3 py-2 text-sm text-foreground ring-1 ring-border focus:outline-none focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Banner URL
              </label>
              <input
                type="url"
                name="bannerUrl"
                value={formData.bannerUrl}
                onChange={onFormChange}
                placeholder="https://..."
                className="w-full rounded-lg bg-surface px-3 py-2 text-sm text-foreground ring-1 ring-border focus:outline-none focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Duration (minutes) *
              </label>
              <input
                type="number"
                name="duration"
                value={formData.duration}
                onChange={onFormChange}
                placeholder="120"
                min="1"
                className="w-full rounded-lg bg-surface px-3 py-2 text-sm text-foreground ring-1 ring-border focus:outline-none focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Release Date *
              </label>
              <input
                type="date"
                name="releaseDate"
                value={formData.releaseDate}
                onChange={onFormChange}
                className="w-full rounded-lg bg-surface px-3 py-2 text-sm text-foreground ring-1 ring-border focus:outline-none focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Language
              </label>
              <select
                name="language"
                value={formData.language}
                onChange={onFormChange}
                className="w-full rounded-lg bg-surface px-3 py-2 text-sm text-foreground ring-1 ring-border focus:outline-none focus:ring-primary"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="it">Italian</option>
                <option value="pt">Portuguese</option>
                <option value="ru">Russian</option>
                <option value="ja">Japanese</option>
                <option value="zh">Chinese</option>
                <option value="hi">Hindi</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Trailer URL
              </label>
              <input
                type="url"
                name="trailerUrl"
                value={formData.trailerUrl}
                onChange={onFormChange}
                placeholder="https://..."
                className="w-full rounded-lg bg-surface px-3 py-2 text-sm text-foreground ring-1 ring-border focus:outline-none focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Cast (comma-separated)
            </label>
            <input
              type="text"
              name="cast"
              value={formData.cast}
              onChange={onFormChange}
              placeholder="Actor 1, Actor 2, Actor 3"
              className="w-full rounded-lg bg-surface px-3 py-2 text-sm text-foreground ring-1 ring-border focus:outline-none focus:ring-primary"
            />
          </div>
        </div>

        <div className="mt-6 flex gap-3 justify-end">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 rounded-lg bg-surface text-foreground ring-1 ring-border hover:bg-accent transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onSubmit}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            {isLoading ? "Saving..." : "Save Content"}
          </button>
        </div>
      </div>
    </div>
  );
}

interface DeleteConfirmModalProps {
  onConfirm: () => void;
  onCancel: () => void;
  isLoading: boolean;
}

function DeleteConfirmModal({ onConfirm, onCancel, isLoading }: DeleteConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-lg bg-background p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10">
            <AlertCircle className="h-6 w-6 text-destructive" />
          </div>
          <h3 className="text-lg font-bold text-foreground">Delete Content</h3>
        </div>

        <p className="text-sm text-muted-foreground mb-6">
          Are you sure you want to delete this content? This action cannot be undone.
        </p>

        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="px-4 py-2 rounded-lg bg-surface text-foreground ring-1 ring-border hover:bg-accent transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors disabled:opacity-50"
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            {isLoading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
