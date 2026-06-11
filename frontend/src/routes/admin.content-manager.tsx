import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import {
  Loader2, ArrowLeft, Save, Upload, Link2,
  ImagePlus, Film, Clapperboard, X, CheckCircle2,
  AlertCircle, Eye
} from "lucide-react";
import { apiClient, genreApi, uploadImage, uploadVideo, uploadTrailer } from "@/lib/api/client";
import { requireAdminAuth } from "@/lib/auth/admin-guard";
import { z } from "zod";
import { zodValidator } from "@tanstack/zod-adapter";

const searchSchema = z.object({ edit: z.string().optional() });

export const Route = createFileRoute("/admin/content-manager")({
  beforeLoad: async () => { await requireAdminAuth(); },
  validateSearch: zodValidator(searchSchema),
  head: () => ({ meta: [{ title: "Content Manager — Admin" }] }),
  component: ContentManager,
});

interface Genre { id: string; name: string; slug: string; }

type UploadMode = "url" | "file";

interface MediaField {
  url: string;
  mode: UploadMode;
  file: File | null;
  uploading: boolean;
  progress: number;
  uploaded: boolean;
  error: string;
}

const emptyMedia = (): MediaField => ({
  url: "", mode: "url", file: null, uploading: false,
  progress: 0, uploaded: false, error: "",
});

interface FormState {
  title: string;
  description: string;
  director: string;
  cast: string;
  duration: string;
  releaseDate: string;
  language: string;
  genreIds: string[];
  poster: MediaField;
  banner: MediaField;
  trailer: MediaField;
  video: MediaField;
}

const emptyForm = (): FormState => ({
  title: "", description: "", director: "", cast: "",
  duration: "", releaseDate: "", language: "en", genreIds: [],
  poster: emptyMedia(), banner: emptyMedia(),
  trailer: emptyMedia(), video: emptyMedia(),
});

// ─── File size formatter ───────────────────────────────────────────────────
function fmtSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`;
}

// ─── MediaInput component ──────────────────────────────────────────────────
function MediaInput({
  label, accept, field, onChange, required = false,
}: {
  label: string;
  accept: string;
  field: MediaField;
  onChange: (patch: Partial<MediaField>) => void;
  required?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const isImage = accept.includes("image");

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-semibold text-muted-foreground">
          {label}{required ? " *" : ""}
        </span>
        <div className="flex rounded-lg overflow-hidden ring-1 ring-border text-[11px]">
          <button
            type="button"
            onClick={() => onChange({ mode: "url", file: null, error: "" })}
            className={`flex items-center gap-1 px-2.5 py-1 font-semibold transition-colors ${field.mode === "url" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:text-foreground"}`}
          >
            <Link2 className="h-3 w-3" /> URL
          </button>
          <button
            type="button"
            onClick={() => onChange({ mode: "file", error: "" })}
            className={`flex items-center gap-1 px-2.5 py-1 font-semibold transition-colors ${field.mode === "file" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:text-foreground"}`}
          >
            <Upload className="h-3 w-3" /> Upload
          </button>
        </div>
      </div>

      {field.mode === "url" ? (
        <input
          type="url"
          value={field.url}
          onChange={(e) => onChange({ url: e.target.value, uploaded: false })}
          placeholder={`https://example.com/${isImage ? "image.jpg" : "video.mp4"}`}
          className={inputCls}
        />
      ) : (
        <div>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onChange({ file: f, url: "", uploaded: false, error: "" });
            }}
          />

          {!field.file ? (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-background py-6 text-muted-foreground hover:border-primary hover:text-primary transition-colors"
            >
              {isImage ? <ImagePlus className="h-7 w-7" /> : <Film className="h-7 w-7" />}
              <span className="text-xs font-semibold">Click to choose file</span>
              <span className="text-[10px]">{accept.replace(/\*/g, "any").replace(/,/g, ", ")}</span>
            </button>
          ) : (
            <div className="rounded-xl bg-background p-3 ring-1 ring-border">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  {isImage ? <ImagePlus className="h-5 w-5 text-primary" /> : <Film className="h-5 w-5 text-primary" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-foreground">{field.file.name}</p>
                  <p className="text-[10px] text-muted-foreground">{fmtSize(field.file.size)}</p>
                  {field.uploading && (
                    <div className="mt-1.5">
                      <div className="h-1.5 overflow-hidden rounded-full bg-border">
                        <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${field.progress}%` }} />
                      </div>
                      <p className="mt-1 text-[10px] text-muted-foreground">{field.progress}% uploading…</p>
                    </div>
                  )}
                  {field.uploaded && !field.uploading && (
                    <p className="mt-0.5 flex items-center gap-1 text-[10px] text-green-500">
                      <CheckCircle2 className="h-3 w-3" /> Uploaded
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => { onChange({ file: null, url: "", uploaded: false, progress: 0 }); if (inputRef.current) inputRef.current.value = ""; }}
                  className="flex-shrink-0 rounded p-1 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {field.error && (
        <p className="mt-1 flex items-center gap-1 text-[11px] text-destructive">
          <AlertCircle className="h-3 w-3" /> {field.error}
        </p>
      )}

      {/* Preview for images */}
      {isImage && field.url && !field.error && (
        <img src={field.url} alt="Preview" loading="lazy"
          className="mt-2 h-24 w-auto rounded-lg object-cover ring-1 ring-border"
          onError={() => onChange({ error: "Cannot load image from this URL" })}
          onLoad={() => onChange({ error: "" })}
        />
      )}
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────
function ContentManager() {
  const navigate = useNavigate();
  const { edit: editId } = Route.useSearch();

  const [form, setForm] = useState<FormState>(emptyForm());
  const [genres, setGenres] = useState<Genre[]>([]);
  const [saving, setSaving] = useState(false);
  const [loadingEdit, setLoadingEdit] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ message: string; movieId: string } | null>(null);

  // Load genres
  useEffect(() => {
    genreApi.getAll()
      .then((d: any) => setGenres(Array.isArray(d) ? d : d?.genres ?? []))
      .catch(() => {});
  }, []);

  // Load movie for editing
  useEffect(() => {
    if (!editId) { setForm(emptyForm()); return; }
    setLoadingEdit(true);
    apiClient.get<any>(`/movies/${editId}`)
      .then((m) => {
        const patchMedia = (url: string): MediaField => ({ ...emptyMedia(), url });
        setForm({
          title: m.title ?? "",
          description: m.description ?? "",
          director: m.director ?? "",
          cast: (m.cast ?? []).join(", "),
          duration: String(m.duration ?? ""),
          releaseDate: m.releaseDate ? m.releaseDate.split("T")[0] : "",
          language: m.language ?? "en",
          genreIds: (m.genre ?? []).map((g: Genre) => g.id),
          poster: patchMedia(m.posterUrl ?? ""),
          banner: patchMedia(m.bannerUrl ?? ""),
          trailer: patchMedia(m.trailerUrl ?? ""),
          video: patchMedia(m.hlsUrl ?? m.bunnyStreamUrl ?? ""),
        });
      })
      .catch(() => setError("Could not load movie for editing."))
      .finally(() => setLoadingEdit(false));
  }, [editId]);

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((p) => ({ ...p, [key]: value }));

  const patchMedia = (key: "poster" | "banner" | "trailer" | "video", patch: Partial<MediaField>) =>
    setForm((p) => ({ ...p, [key]: { ...p[key], ...patch } }));

  const toggleGenre = (id: string) =>
    setField("genreIds", form.genreIds.includes(id)
      ? form.genreIds.filter((g) => g !== id)
      : [...form.genreIds, id]
    );

  // Upload a media field if it has a file selected
  async function uploadField(key: "poster" | "banner" | "trailer" | "video"): Promise<string | null> {
    const field = form[key];
    if (field.mode === "url") return field.url || null;
    if (!field.file) return null;
    if (field.uploaded && field.url) return field.url;

    patchMedia(key, { uploading: true, progress: 0, error: "" });
    try {
      let result;
      if (key === "poster")  result = await uploadImage(field.file, "poster");
      else if (key === "banner")  result = await uploadImage(field.file, "banner");
      else if (key === "trailer") result = await uploadTrailer(field.file, (pct) => patchMedia(key, { progress: pct }));
      else result = await uploadVideo(field.file, (pct) => patchMedia(key, { progress: pct }));

      patchMedia(key, { uploading: false, uploaded: true, url: result.url, progress: 100 });
      return result.url;
    } catch (e: any) {
      patchMedia(key, { uploading: false, error: e.message ?? "Upload failed" });
      return null;
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Validation
    if (!form.title.trim())       { setError("Title is required"); return; }
    if (!form.description.trim()) { setError("Description is required"); return; }
    if (!form.director.trim())    { setError("Director is required"); return; }
    if (!form.duration || isNaN(Number(form.duration))) { setError("Valid duration (minutes) is required"); return; }
    if (!form.releaseDate)        { setError("Release date is required"); return; }

    const hasPoster = form.poster.url || form.poster.file;
    const hasBanner = form.banner.url || form.banner.file;
    if (!hasPoster) { setError("Poster image is required (URL or upload)"); return; }
    if (!hasBanner) { setError("Banner image is required (URL or upload)"); return; }

    setSaving(true);
    try {
      // Upload all files that need uploading
      const [posterUrl, bannerUrl, trailerUrl, videoUrl] = await Promise.all([
        uploadField("poster"),
        uploadField("banner"),
        uploadField("trailer"),
        uploadField("video"),
      ]);

      if (!posterUrl) { setError("Poster upload failed — please try again"); setSaving(false); return; }
      if (!bannerUrl) { setError("Banner upload failed — please try again"); setSaving(false); return; }

      const payload = {
        title:       form.title.trim(),
        description: form.description.trim(),
        posterUrl,
        bannerUrl,
        trailerUrl:  trailerUrl || undefined,
        hlsUrl:      videoUrl   || undefined,
        director:    form.director.trim(),
        cast:        form.cast.split(",").map((s) => s.trim()).filter(Boolean),
        duration:    Number(form.duration),
        releaseDate: form.releaseDate,
        language:    form.language,
        genreIds:    form.genreIds,
        subtitles:   [],
        status:      "DRAFT",
      };

      let movieId: string;
      if (editId) {
        const updated = await apiClient.put<any>(`/admin/movies/${editId}`, payload);
        movieId = editId;
        setSuccess({ message: "Movie updated successfully!", movieId });
      } else {
        const created = await apiClient.post<any>("/admin/movies", payload);
        movieId = created.id;
        setSuccess({
          message: "Movie created as Draft. Publish it from the Content Library.",
          movieId,
        });
        setForm(emptyForm());
      }
    } catch (err: any) {
      setError(err?.data?.message || err?.message || "Failed to save. Check all required fields.");
    } finally {
      setSaving(false);
    }
  };

  if (loadingEdit) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate({ to: "/admin/content" })}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-muted-foreground ring-1 ring-border hover:bg-accent hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h1 className="text-2xl font-black text-foreground">{editId ? "Edit Movie" : "Add New Movie"}</h1>
          <p className="text-sm text-muted-foreground">
            {editId ? "Update movie details below" : "Upload files from your device or enter URLs"}
          </p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-destructive/20 bg-destructive/10 p-4">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-destructive" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Success */}
      {success && (
        <div className="flex items-start gap-3 rounded-xl border border-green-500/20 bg-green-500/10 p-4">
          <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-green-600 dark:text-green-400">{success.message}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Link
                to="/admin/movie-detail/$id"
                params={{ id: success.movieId }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-green-500/20 px-3 py-1.5 text-xs font-bold text-green-600 dark:text-green-400 hover:bg-green-500/30 transition-colors"
              >
                <Eye className="h-3.5 w-3.5" /> View Details
              </Link>
              <Link
                to="/admin/content"
                className="inline-flex items-center gap-1.5 rounded-lg bg-surface px-3 py-1.5 text-xs font-bold text-foreground ring-1 ring-border hover:bg-accent transition-colors"
              >
                Content Library
              </Link>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* ─ Basic Information ─ */}
        <FormSection title="Basic Information">
          <FormField label="Title *">
            <input value={form.title} onChange={(e) => setField("title", e.target.value)}
              placeholder="e.g. The Dark Knight" className={inputCls} />
          </FormField>
          <FormField label="Description *">
            <textarea value={form.description} onChange={(e) => setField("description", e.target.value)}
              placeholder="Brief synopsis…" rows={4} className={`${inputCls} resize-none`} />
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Director *">
              <input value={form.director} onChange={(e) => setField("director", e.target.value)}
                placeholder="e.g. Christopher Nolan" className={inputCls} />
            </FormField>
            <FormField label="Cast (comma-separated)">
              <input value={form.cast} onChange={(e) => setField("cast", e.target.value)}
                placeholder="e.g. Christian Bale, Heath Ledger" className={inputCls} />
            </FormField>
          </div>
        </FormSection>

        {/* ─ Images ─ */}
        <FormSection title="Images" icon={<ImagePlus className="h-4 w-4" />}>
          <div className="grid gap-6 sm:grid-cols-2">
            <MediaInput
              label="Poster (portrait 2:3)" required
              accept="image/jpeg,image/png,image/webp"
              field={form.poster}
              onChange={(p) => patchMedia("poster", p)}
            />
            <MediaInput
              label="Banner (landscape 16:9)" required
              accept="image/jpeg,image/png,image/webp"
              field={form.banner}
              onChange={(p) => patchMedia("banner", p)}
            />
          </div>
        </FormSection>

        {/* ─ Videos ─ */}
        <FormSection title="Videos" icon={<Clapperboard className="h-4 w-4" />}>
          <MediaInput
            label="Movie Video (main video file)"
            accept="video/mp4,video/webm,video/x-matroska,.mkv,.mp4,.webm"
            field={form.video}
            onChange={(p) => patchMedia("video", p)}
          />
          <MediaInput
            label="Trailer (short preview)"
            accept="video/mp4,video/webm,.mp4,.webm"
            field={form.trailer}
            onChange={(p) => patchMedia("trailer", p)}
          />
          <p className="text-[11px] text-muted-foreground">
            💡 Video files are stored on the server. For large productions, use a CDN URL via the URL tab.
          </p>
        </FormSection>

        {/* ─ Details ─ */}
        <FormSection title="Details">
          <div className="grid gap-4 sm:grid-cols-3">
            <FormField label="Duration (minutes) *">
              <input value={form.duration} onChange={(e) => setField("duration", e.target.value)}
                placeholder="e.g. 152" type="number" min="1" className={inputCls} />
            </FormField>
            <FormField label="Release Date *">
              <input value={form.releaseDate} onChange={(e) => setField("releaseDate", e.target.value)}
                type="date" className={inputCls} />
            </FormField>
            <FormField label="Language">
              <select value={form.language} onChange={(e) => setField("language", e.target.value)} className={inputCls}>
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="rw">Kinyarwanda</option>
                <option value="sw">Kiswahili</option>
                <option value="ar">Arabic</option>
                <option value="es">Spanish</option>
                <option value="pt">Portuguese</option>
              </select>
            </FormField>
          </div>
        </FormSection>

        {/* ─ Genres ─ */}
        <FormSection title="Genres">
          {genres.length === 0 ? (
            <p className="text-sm text-muted-foreground">Loading genres…</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {genres.map((g) => (
                <button key={g.id} type="button" onClick={() => toggleGenre(g.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    form.genreIds.includes(g.id)
                      ? "bg-primary text-primary-foreground"
                      : "bg-background text-muted-foreground ring-1 ring-border hover:text-foreground"
                  }`}
                >
                  {g.name}
                </button>
              ))}
            </div>
          )}
        </FormSection>

        {/* ─ Actions ─ */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">
            New movies are saved as <strong>Draft</strong> — publish from the Content Library.
          </p>
          <div className="flex gap-3">
            <button type="button" onClick={() => navigate({ to: "/admin/content" })}
              className="rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-accent transition-colors"
            >
              Cancel
            </button>
            <button type="submit" disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving…</>
                      : <><Save className="h-4 w-4" /> {editId ? "Update Movie" : "Create Movie"}</>}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

// ─── Shared styles & helpers ───────────────────────────────────────────────
const inputCls = "w-full rounded-xl bg-background px-4 py-2.5 text-sm text-foreground ring-1 ring-border placeholder:text-muted-foreground focus:outline-none focus:ring-primary transition-colors";

function FormSection({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-surface p-6 ring-1 ring-border">
      <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
        {icon}{title}
      </h3>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
