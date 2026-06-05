import poster1 from "@/assets/poster-1.jpg";
import poster2 from "@/assets/poster-2.jpg";
import poster3 from "@/assets/poster-3.jpg";
import poster4 from "@/assets/poster-4.jpg";
import poster5 from "@/assets/poster-5.jpg";
import poster6 from "@/assets/poster-6.jpg";

export type Genre = "action" | "drama" | "horror" | "romance" | "comedy" | "scifi" | "originals" | "documentary";

export const genreLabels: Record<Genre, string> = {
  action: "Action",
  drama: "Drama",
  horror: "Horror",
  romance: "Romance",
  comedy: "Comedy",
  scifi: "Sci-Fi",
  originals: "Originals",
  documentary: "Documentary",
};

export interface MovieItem {
  image: string;
  title: string;
  subtitle: string;
  genre: Genre;
  badge?: { text: string; variant: "green" | "teal" | "orange" | "red" };
  translationId?: string;
}

export const movieData: Record<"trending" | "newReleases" | "comingSoon" | "popular", MovieItem[]> = {
  trending: [
    { image: poster1, title: "XO, Kitty", subtitle: "Jovi", genre: "romance", badge: { text: "S1 EP1", variant: "green" }, translationId: "xo-kitty" },
    { image: poster2, title: "Tom Clancy's Jack Ryan", subtitle: "Sikov", genre: "action", badge: { text: "Filme", variant: "green" }, translationId: "jack-ryan" },
    { image: poster3, title: "My Strange Hero", subtitle: "Savimbi", genre: "comedy", badge: { text: "Series", variant: "teal" }, translationId: "my-strange-hero" },
    { image: poster4, title: "The Price of Confession", subtitle: "Mungeli", genre: "drama", badge: { text: "Series", variant: "teal" }, translationId: "price-of-confession" },
    { image: poster5, title: "Golden Scenery of Tomorrow", subtitle: "B.Man", genre: "drama", badge: { text: "Series", variant: "teal" }, translationId: "golden-scenery" },
    { image: poster6, title: "Brothers Under the Sun", subtitle: "Siniya", genre: "drama", badge: { text: "Filme", variant: "green" }, translationId: "brothers-sun" },
    { image: poster1, title: "An Empress and I", subtitle: "Vj Tcr", genre: "romance", badge: { text: "Filme", variant: "green" }, translationId: "empress-and-i" },
    { image: poster2, title: "My Dearest", subtitle: "Siniya", genre: "romance", badge: { text: "Filme", variant: "green" }, translationId: "my-dearest" },
  ],
  newReleases: [
    { image: poster3, title: "My Strange Hero S1", subtitle: "Savimbi", genre: "comedy", badge: { text: "S1 EP6", variant: "green" } },
    { image: poster4, title: "Confession Files", subtitle: "Mungeli", genre: "drama", badge: { text: "S1 EP5", variant: "green" } },
    { image: poster5, title: "Golden Scenery", subtitle: "B.Man", genre: "drama", badge: { text: "S1 EP6", variant: "green" } },
    { image: poster6, title: "Brothers Sun", subtitle: "Siniya", genre: "action", badge: { text: "Filme", variant: "green" } },
    { image: poster1, title: "An Empress II", subtitle: "Vj Tcr", genre: "romance", badge: { text: "Filme", variant: "green" } },
    { image: poster2, title: "Dearest Returns", subtitle: "Siniya", genre: "romance", badge: { text: "Filme", variant: "green" } },
    { image: poster3, title: "Jack Ryan S5", subtitle: "Sikov", genre: "action", badge: { text: "Filme", variant: "green" } },
    { image: poster4, title: "The Mummy", subtitle: "Siniya", genre: "horror", badge: { text: "Filme", variant: "green" } },
  ],
  comingSoon: [
    { image: poster5, title: "Prisoner", subtitle: "Jovi", genre: "drama", badge: { text: "S2 EP8F", variant: "green" } },
    { image: poster6, title: "Addicted", subtitle: "Savimbi", genre: "drama", badge: { text: "Filme", variant: "green" } },
    { image: poster1, title: "House of David", subtitle: "Mungeli", genre: "drama", badge: { text: "S1 EP82F", variant: "green" } },
    { image: poster2, title: "Yabani", subtitle: "B.Man", genre: "drama", badge: { text: "S2 EP8F", variant: "green" } },
    { image: poster3, title: "Erma", subtitle: "Siniya", genre: "horror", badge: { text: "S1 EP57", variant: "green" } },
    { image: poster4, title: "Tuhog", subtitle: "Vj Tcr", genre: "comedy", badge: { text: "Filme", variant: "green" } },
    { image: poster5, title: "Golden Sky", subtitle: "Siniya", genre: "scifi", badge: { text: "Filme", variant: "green" } },
    { image: poster6, title: "Dearest Two", subtitle: "Siniya", genre: "romance", badge: { text: "Filme", variant: "green" } },
  ],
  popular: [
    { image: poster1, title: "My Dearest Assassin", subtitle: "Jovi", genre: "action", badge: { text: "Filme", variant: "green" } },
    { image: poster2, title: "Jack Ryan Origins", subtitle: "Sikov", genre: "action", badge: { text: "Filme", variant: "green" } },
    { image: poster3, title: "Lee Cronin's Mummy", subtitle: "Siniya", genre: "horror", badge: { text: "Filme", variant: "green" } },
    { image: poster4, title: "X-Men: Dark Phoenix", subtitle: "Mungeli", genre: "scifi", badge: { text: "Filme", variant: "green" } },
    { image: poster5, title: "Share The Dignity", subtitle: "B.Man", genre: "documentary", badge: { text: "Filme", variant: "green" } },
    { image: poster6, title: "H.X", subtitle: "Siniya", genre: "scifi", badge: { text: "Filme", variant: "green" } },
    { image: poster1, title: "Camp's Grands", subtitle: "Vj Tcr", genre: "comedy", badge: { text: "Filme", variant: "green" } },
    { image: poster2, title: "Vengeance", subtitle: "Siniya", genre: "action", badge: { text: "Filme", variant: "green" } },
  ],
};

export type TabKey = "all" | "movies" | "series";

export const tabs: { key: TabKey; label: string }[] = [
  { key: "all", label: "Zose" },
  { key: "movies", label: "Filme gusa" },
  { key: "series", label: "Serie gusa" },
];

export const allItems: MovieItem[] = [
  ...movieData.trending,
  ...movieData.newReleases,
  ...movieData.comingSoon,
  ...movieData.popular,
];
