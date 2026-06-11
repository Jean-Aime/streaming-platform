import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import {
  Loader2, ArrowLeft, Save, Plus, Trash2, Edit2,
  Tv, Film, ChevronDown, ChevronRight, CheckCircle2, AlertCircle, X,
  Upload, Link2, ImagePlus,
} from "lucide-react";
import { apiClient, seriesApi, genreApi, uploadImage, uploadTrailer } from "@/lib/api/client";
import { requireAdminAuth } from "@/lib/auth/admin-guard";
import { z } from "zod";
import { zodValidator } from "@tanstack/zod-adapter";

const searchSchema = z.object({ edit: z.string().optional() });

export const Route = createFileRoute("/admin/series-manager")({
  beforeLoad: async () => { await requireAdminAuth(); },
  validateSearch: zodValidator(searchSchema),
  head: () => ({ meta: [{ title: "Series Manager — Admin" }] }),
  component: SeriesManager,
});

// ─── types ─────────────────────────────────────────────────────────────────
interface Genre { id: string; name: string; }

interface Season {
  id?: string;
  seasonNumber: number;
  title: string;
  description: string;
  releaseDate: string;
  posterUrl: string;
  episodes: Episode[];
  isOpen?: boolean;
}

interface Episode {
  id?: string;
  episodeNumber: number;
  title: string;
  description: string;
  duration: number | string;
  releaseDate: string;
  thumbnailUrl: string;
  hlsUrl: string;
}

type UploadMode = "url" | "file";
interface MediaField { url: string; mode: UploadMode; file: File | null; uploading: boolean; progress: number; error: string; }
const emptyMedia = (): MediaField => ({ url: "", mode: "url", file: null, uploading: false, progress: 0, error: "" });

const emptyEpisode = (n: number): Episode => ({
  episodeNumber: n, title: "", description: "",
  duration: "", releaseDate: "", thumbnailUrl: "", hlsUrl: "",
});

const emptySeason = (n: number): Season => ({
  seasonNumber: n, title: `Season ${n}`, description: "",
  releaseDate: "", posterUrl: "", episodes: [emptyEpisode(1)], isOpen: true,
});

// ─── shared css ────────────────────────────────────────────────────────────
const inp = "w-full rounded-xl bg-background px-4 py-2.5 text-sm text-foreground ring-1 ring-border placeholder:text-muted-foreground focus:outline-none focus:ring-primary transition-colors";
const LANGS = [["en","English"],["fr","Français"],["rw","Kinyarwanda"],["sw","Swahili"],["es","Spanish"],["pt","Portuguese"],["ar","Arabic"],["zh","Chinese"],["hi","Hindi"],["ja","Japanese"]];
const AGE_RATINGS = ["G","PG","PG-13","R","NC-17","NR"];

// ─── Image upload field ─────────────────────────────────────────────────────
function ImgField({ label, field, onChange, uploadType = "image" }: {
  label: string; field: MediaField;
  onChange: (p: Partial<MediaField>) => void;
  uploadType?: "poster" | "banner" | "image";
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-xs font-semibold text-muted-foreground">{label}</span>
        <div className="flex rounded-lg overflow-hidden ring-1 ring-border text-[11px]">
          {(["url","file"] as UploadMode[]).map((m) => (
            <button key={m} type="button" onClick={() => onChange({ mode: m, error: "" })}
              className={`flex items-center gap-1 px-2 py-1 font-semibold transition-colors ${field.mode === m ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:text-foreground"}`}
            >
              {m === "url" ? <Link2 className="h-3 w-3" /> : <Upload className="h-3 w-3" />}
              {m === "url" ? "URL" : "Upload"}
            </button>
          ))}
        </div>
      </div>
      {field.mode === "url" ? (
        <input type="url" value={field.url} onChange={(e) => onChange({ url: e.target.value })} placeholder="https://…" className={inp} />
      ) : (
        <>
          <input ref={ref} type="file" accept="image/*" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) onChange({ file: f, url: "", error: "" }); }}
          />
          {!field.file ? (
            <button type="button" onClick={() => ref.current?.click()}
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-background py-4 text-xs text-muted-foreground hover:border-primary hover:text-primary"
            >
              <ImagePlus className="h-5 w-5" /> Choose image
            </button>
          ) : (
            <div className="flex items-center gap-3 rounded-xl bg-background p-3 ring-1 ring-border">
              <ImagePlus className="h-5 w-5 text-primary" />
              <span className="flex-1 truncate text-xs">{field.file.name}</span>
              {field.uploading && <span className="text-[10px] text-primary">{field.progress}%</span>}
              {!field.uploading && field.url && <CheckCircle2 className="h-4 w-4 text-green-500" />}
              <button type="button" onClick={() => { onChange({ file: null, url: "", progress: 0 }); if (ref.current) ref.current.value = ""; }}>
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          )}
        </>
      )}
      {field.error && <p className="mt-1 text-[11px] text-destructive">{field.error}</p>}
      {field.url && field.mode === "url" && (
        <img src={field.url} alt="" className="mt-2 h-16 w-auto rounded object-cover ring-1 ring-border"
          onError={() => onChange({ error: "Cannot load image" })} onLoad={() => onChange({ error: "" })} />
      )}
    </div>
  );
}

// ─── Episode row ─────────────────────────────────────────────────────────────
function EpisodeRow({ ep, onChange, onDelete, seasonIdx }: {
  ep: Episode; onChange: (ep: Episode) => void;
  onDelete: () => void; seasonIdx: number;
}) {
  const [open, setOpen] = useState(false);
  const f = (k: keyof Episode, v: any) => onChange({ ...ep, [k]: v });
  return (
    <div className="rounded-xl bg-background ring-1 ring-border">
      <button type="button" onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left"
      >
        {open ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        <span className="text-sm font-semibold text-foreground">
          E{ep.episodeNumber}: {ep.title || <span className="italic text-muted-foreground">Untitled</span>}
        </span>
        <button type="button" onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="ml-auto rounded p-1 text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </button>
      {open && (
        <div className="border-t border-border px-4 pb-4 pt-3 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Episode Number</label>
              <input type="number" min={1} value={ep.episodeNumber}
                onChange={(e) => f("episodeNumber", Number(e.target.value))} className={inp} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Title *</label>
              <input value={ep.title} onChange={(e) => f("title", e.target.value)} placeholder="Episode title" className={inp} />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted-foreground">Description</label>
            <textarea value={ep.description} onChange={(e) => f("description", e.target.value)}
              rows={2} className={`${inp} resize-none`} placeholder="Episode synopsis…" />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Duration (min)</label>
              <input type="number" min={1} value={ep.duration}
                onChange={(e) => f("duration", e.target.value)} placeholder="42" className={inp} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Release Date</label>
              <input type="date" value={ep.releaseDate} onChange={(e) => f("releaseDate", e.target.value)} className={inp} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Thumbnail URL</label>
              <input type="url" value={ep.thumbnailUrl} onChange={(e) => f("thumbnailUrl", e.target.value)} placeholder="https://…" className={inp} />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted-foreground">Video URL (HLS / MP4)</label>
            <input type="url" value={ep.hlsUrl} onChange={(e) => f("hlsUrl", e.target.value)} placeholder="https://cdn.example.com/episode.m3u8" className={inp} />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Season panel ─────────────────────────────────────────────────────────────
function SeasonPanel({ season, onChange, onDelete }: {
  season: Season; onChange: (s: Season) => void; onDelete: () => void;
}) {
  const [open, setOpen] = useState(season.isOpen ?? false);
  const f = (k: keyof Season, v: any) => onChange({ ...season, [k]: v });

  const addEpisode = () => onChange({
    ...season,
    episodes: [...season.episodes, emptyEpisode(season.episodes.length + 1)],
  });

  const updateEpisode = (idx: number, ep: Episode) => {
    const eps = [...season.episodes];
    eps[idx] = ep;
    onChange({ ...season, episodes: eps });
  };

  const deleteEpisode = (idx: number) => {
    const eps = season.episodes.filter((_, i) => i !== idx)
      .map((e, i) => ({ ...e, episodeNumber: i + 1 }));
    onChange({ ...season, episodes: eps });
  };

  return (
    <div className="rounded-2xl bg-surface ring-1 ring-border">
      {/* Season header */}
      <div className="flex items-center gap-3 px-5 py-4">
        <button type="button" onClick={() => setOpen((o) => !o)}>
          {open ? <ChevronDown className="h-5 w-5 text-primary" /> : <ChevronRight className="h-5 w-5 text-muted-foreground" />}
        </button>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-foreground">Season {season.seasonNumber} — {season.title || "Untitled"}</p>
          <p className="text-xs text-muted-foreground">{season.episodes.length} episode{season.episodes.length !== 1 ? "s" : ""}</p>
        </div>
        <button type="button" onClick={onDelete} className="rounded-lg p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {open && (
        <div className="border-t border-border px-5 pb-5 pt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Season Number</label>
              <input type="number" min={1} value={season.seasonNumber} onChange={(e) => f("seasonNumber", Number(e.target.value))} className={inp} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Season Title *</label>
              <input value={season.title} onChange={(e) => f("title", e.target.value)} placeholder="e.g. Season 1" className={inp} />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-muted-foreground">Description</label>
            <textarea value={season.description} onChange={(e) => f("description", e.target.value)}
              rows={2} className={`${inp} resize-none`} placeholder="Season overview…" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Release Date</label>
              <input type="date" value={season.releaseDate} onChange={(e) => f("releaseDate", e.target.value)} className={inp} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Season Poster URL</label>
              <input type="url" value={season.posterUrl} onChange={(e) => f("posterUrl", e.target.value)} placeholder="https://…" className={inp} />
            </div>
          </div>

          {/* Episodes */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Episodes ({season.episodes.length})
              </h4>
              <button type="button" onClick={addEpisode}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary/20"
              >
                <Plus className="h-3.5 w-3.5" /> Add Episode
              </button>
            </div>
            <div className="space-y-2">
              {season.episodes.map((ep, idx) => (
                <EpisodeRow key={idx} ep={ep}
                  onChange={(e) => updateEpisode(idx, e)}
                  onDelete={() => deleteEpisode(idx)}
                  seasonIdx={idx}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────
function SeriesManager() {
  const navigate = useNavigate();
  const { edit: editId } = Route.useSearch();

  const [genres, setGenres] = useState<Genre[]>([]);
  const [saving, setSaving] = useState(false);
  const [loadingEdit, setLoadingEdit] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form fields
  const [title, setTitle]               = useState("");
  const [originalTitle, setOriginalTitle] = useState("");
  const [description, setDescription]   = useState("");
  const [director, setDirector]         = useState("");
  const [cast, setCast]                 = useState("");
  const [language, setLanguage]         = useState("en");
  const [country, setCountry]           = useState("");
  const [ageRating, setAgeRating]       = useState("");
  const [releaseDate, setReleaseDate]   = useState("");
  const [genreIds, setGenreIds]         = useState<string[]>([]);
  const [seriesStatus, setSeriesStatus] = useState("ONGOING");
  const [isFeatured, setIsFeatured]     = useState(false);
  const [isTrending, setIsTrending]     = useState(false);
  const [isRecommended, setIsRecommended] = useState(false);

  const [poster, setPoster] = useState<MediaField>(emptyMedia());
  const [banner, setBanner] = useState<MediaField>(emptyMedia());
  const [trailer, setTrailer] = useState<MediaField>(emptyMedia());

  const [seasons, setSeasons] = useState<Season[]>([emptySeason(1)]);

  useEffect(() => {
    genreApi.getAll().then((d: any) => setGenres(Array.isArray(d) ? d : d?.genres ?? [])).catch(() => {});
  }, []);

  useEffect(() => {
    if (!editId) return;
    setLoadingEdit(true);
    seriesApi.getById(editId).then((s: any) => {
      setTitle(s.title ?? "");
      setOriginalTitle(s.originalTitle ?? "");
      setDescription(s.description ?? "");
      setDirector(s.director ?? "");
      setCast((s.cast ?? []).join(", "));
      setLanguage(s.language ?? "en");
      setCountry(s.country ?? "");
      setAgeRating(s.ageRating ?? "");
      setReleaseDate(s.releaseDate?.split("T")[0] ?? "");
      setGenreIds((s.genre ?? []).map((g: Genre) => g.id));
      setSeriesStatus(s.seriesStatus ?? "ONGOING");
      setIsFeatured(s.isFeatured ?? false);
      setIsTrending(s.isTrending ?? false);
      setIsRecommended(s.isRecommended ?? false);
      setPoster((p) => ({ ...p, url: s.posterUrl ?? "" }));
      setBanner((p) => ({ ...p, url: s.bannerUrl ?? "" }));
      setTrailer((p) => ({ ...p, url: s.trailerUrl ?? "" }));

      // Load seasons
      if (s.seasons?.length > 0) {
        setSeasons(s.seasons.map((sea: any) => ({
          id: sea.id,
          seasonNumber: sea.seasonNumber,
          title: sea.title,
          description: sea.description ?? "",
          releaseDate: sea.releaseDate?.split("T")[0] ?? "",
          posterUrl: sea.posterUrl ?? "",
          isOpen: false,
          episodes: (sea.episodes ?? []).map((ep: any) => ({
            id: ep.id,
            episodeNumber: ep.episodeNumber,
            title: ep.title,
            description: ep.description ?? "",
            duration: ep.duration,
            releaseDate: ep.releaseDate?.split("T")[0] ?? "",
            thumbnailUrl: ep.thumbnailUrl ?? "",
            hlsUrl: ep.hlsUrl ?? "",
          })),
        })));
      }
    }).catch(() => setError("Could not load series for editing."))
      .finally(() => setLoadingEdit(false));
  }, [editId]);

  // Upload a media field
  async function uploadField(field: MediaField, set: (p: Partial<MediaField>) => void, type: "poster" | "banner" | "image"): Promise<string> {
    if (field.mode === "url") return field.url;
    if (!field.file) return "";
    set({ uploading: true, progress: 0 });
    try {
      const result = type === "banner" ? await uploadImage(field.file, "banner") : await uploadImage(field.file, "poster");
      set({ uploading: false, url: result.url, progress: 100 });
      return result.url;
    } catch (e: any) {
      set({ uploading: false, error: e.message ?? "Upload failed" });
      return "";
    }
  }

  async function uploadTrailerField(): Promise<string> {
    if (trailer.mode === "url") return trailer.url;
    if (!trailer.file) return "";
    setTrailer((p) => ({ ...p, uploading: true, progress: 0 }));
    try {
      const { uploadTrailer: uploadT } = await import("@/lib/api/client");
      const result = await uploadT(trailer.file, (pct) => setTrailer((p) => ({ ...p, progress: pct })));
      setTrailer((p) => ({ ...p, uploading: false, url: result.url, progress: 100 }));
      return result.url;
    } catch (e: any) {
      setTrailer((p) => ({ ...p, uploading: false, error: e.message ?? "Upload failed" }));
      return "";
    }
  }

  const toggleGenre = (id: string) =>
    setGenreIds((prev) => prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]);

  const addSeason = () => setSeasons((prev) => [...prev, emptySeason(prev.length + 1)]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!title.trim()) { setError("Series title is required"); return; }
    if (!description.trim()) { setError("Description is required"); return; }
    if (!director.trim()) { setError("Director is required"); return; }
    if (!releaseDate) { setError("Release date is required"); return; }
    const hasPoster = poster.url || poster.file;
    if (!hasPoster) { setError("Poster image is required"); return; }

    setSaving(true);
    try {
      const [posterUrl, bannerUrl, trailerUrl] = await Promise.all([
        uploadField(poster, (p) => setPoster((x) => ({ ...x, ...p })), "poster"),
        uploadField(banner, (p) => setBanner((x) => ({ ...x, ...p })), "banner"),
        uploadTrailerField(),
      ]);
      if (!posterUrl) { setError("Poster upload failed"); setSaving(false); return; }

      const payload = {
        title: title.trim(), originalTitle: originalTitle.trim() || undefined,
        description: description.trim(), director: director.trim(),
        cast: cast.split(",").map((s) => s.trim()).filter(Boolean),
        language, country: country || undefined, ageRating: ageRating || undefined,
        releaseDate, releaseYear: new Date(releaseDate).getFullYear(),
        posterUrl, bannerUrl: bannerUrl || posterUrl,
        trailerUrl: trailerUrl || undefined,
        genreIds, seriesStatus, isFeatured, isTrending, isRecommended,
      };

      let seriesId: string;
      if (editId) {
        await seriesApi.update(editId, payload);
        seriesId = editId;
      } else {
        const created: any = await seriesApi.create(payload);
        seriesId = created.id;
      }

      // Save seasons + episodes
      for (const season of seasons) {
        let savedSeasonId = season.id;
        if (season.id) {
          await seriesApi.updateSeason(seriesId, season.id, {
            title: season.title, description: season.description,
            releaseDate: season.releaseDate || undefined,
            posterUrl: season.posterUrl || undefined,
          });
        } else {
          const s: any = await seriesApi.createSeason(seriesId, {
            seasonNumber: season.seasonNumber, title: season.title,
            description: season.description || undefined,
            releaseDate: season.releaseDate || undefined,
            posterUrl: season.posterUrl || undefined,
          });
          savedSeasonId = s.id;
        }
        // Episodes
        for (const ep of season.episodes) {
          if (!ep.title.trim()) continue;
          const epPayload = {
            seasonNumber: season.seasonNumber,
            episodeNumber: ep.episodeNumber,
            title: ep.title, description: ep.description,
            duration: Number(ep.duration) || 0,
            releaseDate: ep.releaseDate || new Date().toISOString().split("T")[0],
            thumbnailUrl: ep.thumbnailUrl || undefined,
            hlsUrl: ep.hlsUrl || undefined,
            seasonId: savedSeasonId,
          };
          if (ep.id) {
            await seriesApi.updateEpisode(seriesId, ep.id, epPayload);
          } else {
            await seriesApi.createEpisode(seriesId, epPayload).catch(() => {});
          }
        }
      }

      setSuccess(editId ? "Series updated!" : "Series created as Draft!");
      if (!editId) navigate({ to: "/admin/content" });
    } catch (err: any) {
      setError(err?.data?.message || err?.message || "Failed to save series");
    } finally {
      setSaving(false);
    }
  };

  if (loadingEdit) return (
    <div className="flex items-center justify-center py-24">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate({ to: "/admin/content" })}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-muted-foreground ring-1 ring-border hover:bg-accent hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <Tv className="h-6 w-6 text-primary" />
            {editId ? "Edit Series" : "Add New Series"}
          </h1>
          <p className="text-sm text-muted-foreground">Fill in series info then add seasons and episodes</p>
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-destructive/20 bg-destructive/10 p-4">
          <AlertCircle className="h-4 w-4 flex-shrink-0 text-destructive mt-0.5" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}
      {success && (
        <div className="flex items-start gap-3 rounded-xl border border-green-500/20 bg-green-500/10 p-4">
          <CheckCircle2 className="h-5 w-5 text-green-500" />
          <p className="text-sm text-green-600">{success}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* ── Basic Info ── */}
        <Section title="Series Information">
          <Field label="Series Title *">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Breaking Bad" className={inp} />
          </Field>
          <Field label="Original Title">
            <input value={originalTitle} onChange={(e) => setOriginalTitle(e.target.value)} placeholder="Original language title" className={inp} />
          </Field>
          <Field label="Description *">
            <textarea value={description} onChange={(e) => setDescription(e.target.value)}
              rows={4} placeholder="Series synopsis…" className={`${inp} resize-none`} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Director *">
              <input value={director} onChange={(e) => setDirector(e.target.value)} placeholder="e.g. Vince Gilligan" className={inp} />
            </Field>
            <Field label="Cast (comma-separated)">
              <input value={cast} onChange={(e) => setCast(e.target.value)} placeholder="Bryan Cranston, Aaron Paul" className={inp} />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Language">
              <select value={language} onChange={(e) => setLanguage(e.target.value)} className={inp}>
                {LANGS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </Field>
            <Field label="Country">
              <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="US, RW, FR…" className={inp} />
            </Field>
            <Field label="Age Rating">
              <select value={ageRating} onChange={(e) => setAgeRating(e.target.value)} className={inp}>
                <option value="">Select…</option>
                {AGE_RATINGS.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Release Date *">
              <input type="date" value={releaseDate} onChange={(e) => setReleaseDate(e.target.value)} className={inp} />
            </Field>
            <Field label="Series Status">
              <select value={seriesStatus} onChange={(e) => setSeriesStatus(e.target.value)} className={inp}>
                <option value="ONGOING">Ongoing</option>
                <option value="COMPLETED">Completed</option>
                <option value="UPCOMING">Upcoming</option>
              </select>
            </Field>
          </div>
        </Section>

        {/* ── Images ── */}
        <Section title="Images">
          <div className="grid gap-6 sm:grid-cols-2">
            <ImgField label="Poster (portrait 2:3) *" field={poster} onChange={(p) => setPoster((x) => ({ ...x, ...p }))} uploadType="poster" />
            <ImgField label="Banner (landscape 16:9)" field={banner} onChange={(p) => setBanner((x) => ({ ...x, ...p }))} uploadType="banner" />
          </div>
          <Field label="Trailer URL or File">
            <div className="flex gap-2">
              <input type="url" value={trailer.url} onChange={(e) => setTrailer((p) => ({ ...p, url: e.target.value, mode: "url" }))}
                placeholder="https://youtube.com/watch?v=…" className={inp} />
            </div>
          </Field>
        </Section>

        {/* ── Genres ── */}
        <Section title="Genres">
          {genres.length === 0
            ? <p className="text-sm text-muted-foreground">No genres available.</p>
            : <div className="flex flex-wrap gap-2">
                {genres.map((g) => (
                  <button key={g.id} type="button" onClick={() => toggleGenre(g.id)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      genreIds.includes(g.id) ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground ring-1 ring-border hover:text-foreground"
                    }`}
                  >
                    {g.name}
                  </button>
                ))}
              </div>
          }
        </Section>

        {/* ── Toggles ── */}
        <Section title="Content Flags">
          <div className="grid gap-4 sm:grid-cols-3">
            {([
              ["isFeatured", isFeatured, setIsFeatured, "⭐ Featured"],
              ["isTrending", isTrending, setIsTrending, "🔥 Trending"],
              ["isRecommended", isRecommended, setIsRecommended, "👍 Recommended"],
            ] as const).map(([, val, set, label]) => (
              <label key={label} className="flex cursor-pointer items-center gap-3 rounded-xl bg-background p-3 ring-1 ring-border">
                <div
                  onClick={() => (set as any)(!val)}
                  className={`relative h-5 w-9 rounded-full transition-colors ${val ? "bg-primary" : "bg-border"}`}
                >
                  <div className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${val ? "translate-x-4" : "translate-x-0.5"}`} />
                </div>
                <span className="text-sm font-medium text-foreground">{label}</span>
              </label>
            ))}
          </div>
        </Section>

        {/* ── Seasons & Episodes ── */}
        <Section title={`Seasons & Episodes (${seasons.length} season${seasons.length !== 1 ? "s" : ""})`}>
          <div className="space-y-3">
            {seasons.map((season, idx) => (
              <SeasonPanel key={idx} season={season}
                onChange={(s) => { const ss = [...seasons]; ss[idx] = s; setSeasons(ss); }}
                onDelete={() => {
                  const ss = seasons.filter((_, i) => i !== idx).map((s, i) => ({ ...s, seasonNumber: i + 1 }));
                  setSeasons(ss.length === 0 ? [emptySeason(1)] : ss);
                }}
              />
            ))}
          </div>
          <button type="button" onClick={addSeason}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-3 text-sm font-semibold text-muted-foreground hover:border-primary hover:text-primary transition-colors"
          >
            <Plus className="h-4 w-4" /> Add Season {seasons.length + 1}
          </button>
          <p className="text-[11px] text-muted-foreground">
            💡 Episodes with empty titles will be skipped. You can add more later from the series detail page.
          </p>
        </Section>

        {/* ── Actions ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">Series starts as <strong>Draft</strong> — publish from Content Library.</p>
          <div className="flex gap-3">
            <button type="button" onClick={() => navigate({ to: "/admin/content" })}
              className="rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-accent"
            >
              Cancel
            </button>
            <button type="submit" disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              {saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving…</> : <><Save className="h-4 w-4" /> {editId ? "Update Series" : "Create Series"}</>}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-surface p-6 ring-1 ring-border">
      <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">{title}</h3>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
