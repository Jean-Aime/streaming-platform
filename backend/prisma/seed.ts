import { PrismaClient, UserRole, ContentStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

// ─────────────────────────────────────────────────────────────
// POSTER / BANNER helpers — use real placeholder service
// ─────────────────────────────────────────────────────────────
const poster = (text: string) =>
  `https://placehold.co/300x450/1a1a2e/e94560?text=${encodeURIComponent(text)}`;

const banner = (text: string) =>
  `https://placehold.co/1920x1080/1a1a2e/e94560?text=${encodeURIComponent(text)}`;

async function main() {
  console.log('🌱  Starting comprehensive database seed...\n');

  // ── ADMIN + DEFAULT USERS ────────────────────────────────
  const adminPassword = await bcrypt.hash('Admin@123456', 12);
  const userPassword  = await bcrypt.hash('User@123456',  12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@streaming.local' },
    update: { password: adminPassword, role: UserRole.ADMIN, isActive: true },
    create: {
      email:     'admin@streaming.local',
      username:  'admin',
      password:  adminPassword,
      firstName: 'Platform',
      lastName:  'Admin',
      role:      UserRole.ADMIN,
      isActive:  true,
      emailVerified: true,
    },
  });
  console.log(`✅  Admin user:  ${admin.email}  /  Admin@123456`);

  const demo = await prisma.user.upsert({
    where: { email: 'demo@streaming.local' },
    update: {},
    create: {
      email:     'demo@streaming.local',
      username:  'demouser',
      password:  userPassword,
      firstName: 'Demo',
      lastName:  'User',
      role:      UserRole.USER,
      isActive:  true,
      emailVerified: true,
    },
  });
  console.log(`✅  Demo user:   ${demo.email}  /  User@123456\n`);

  // ── CATEGORIES ──────────────────────────────────────────
  const catData = [
    { name: 'Action & Adventure', slug: 'action-adventure', description: 'High-octane action and thrilling adventures' },
    { name: 'Drama',              slug: 'drama',             description: 'Compelling dramatic storytelling' },
    { name: 'Comedy',             slug: 'comedy',            description: 'Light-hearted and funny content' },
    { name: 'Horror & Thriller',  slug: 'horror-thriller',   description: 'Scary and suspenseful films' },
    { name: 'Sci-Fi & Fantasy',   slug: 'scifi-fantasy',     description: 'Science fiction and fantasy worlds' },
    { name: 'Romance',            slug: 'romance',           description: 'Romantic stories and love tales' },
    { name: 'Documentary',        slug: 'documentary',       description: 'Real-world documentaries' },
  ];

  const categories: Record<string, string> = {};
  for (const c of catData) {
    const cat = await prisma.category.upsert({
      where:  { slug: c.slug },
      update: {},
      create: c,
    });
    categories[c.slug] = cat.id;
  }
  console.log(`✅  ${catData.length} categories created`);

  // ── GENRES ──────────────────────────────────────────────
  const genreData = [
    { name: 'Action',       slug: 'action',      categorySlug: 'action-adventure' },
    { name: 'Adventure',    slug: 'adventure',   categorySlug: 'action-adventure' },
    { name: 'Crime',        slug: 'crime',       categorySlug: 'drama' },
    { name: 'Drama',        slug: 'drama',       categorySlug: 'drama' },
    { name: 'Comedy',       slug: 'comedy',      categorySlug: 'comedy' },
    { name: 'Horror',       slug: 'horror',      categorySlug: 'horror-thriller' },
    { name: 'Thriller',     slug: 'thriller',    categorySlug: 'horror-thriller' },
    { name: 'Sci-Fi',       slug: 'scifi',       categorySlug: 'scifi-fantasy' },
    { name: 'Fantasy',      slug: 'fantasy',     categorySlug: 'scifi-fantasy' },
    { name: 'Romance',      slug: 'romance',     categorySlug: 'romance' },
    { name: 'Documentary',  slug: 'documentary', categorySlug: 'documentary' },
    { name: 'Superhero',    slug: 'superhero',   categorySlug: 'action-adventure' },
  ];

  const genres: Record<string, string> = {};
  for (const g of genreData) {
    const genre = await prisma.genre.upsert({
      where:  { slug: g.slug },
      update: {},
      create: { name: g.name, slug: g.slug, categoryId: categories[g.categorySlug] },
    });
    genres[g.slug] = genre.id;
  }
  console.log(`✅  ${genreData.length} genres created`);

  // ── MOVIES ──────────────────────────────────────────────
  const movieData = [
    {
      title:       'The Dark Knight',
      description: 'When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest psychological tests of his ability to fight injustice.',
      director:    'Christopher Nolan',
      cast:        ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Maggie Gyllenhaal'],
      duration:    152,
      releaseDate: '2008-07-18',
      rating:      9.0,
      views:       158000,
      language:    'en',
      genreSlug:   ['action', 'crime', 'drama'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'Inception',
      description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.',
      director:    'Christopher Nolan',
      cast:        ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page', 'Tom Hardy'],
      duration:    148,
      releaseDate: '2010-07-16',
      rating:      8.8,
      views:       134000,
      language:    'en',
      genreSlug:   ['scifi', 'action', 'thriller'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'Interstellar',
      description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
      director:    'Christopher Nolan',
      cast:        ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
      duration:    169,
      releaseDate: '2014-11-07',
      rating:      8.6,
      views:       121000,
      language:    'en',
      genreSlug:   ['scifi', 'adventure', 'drama'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'The Avengers',
      description: 'Earth\'s mightiest heroes must come together to stop Loki and his alien army from enslaving humanity.',
      director:    'Joss Whedon',
      cast:        ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo', 'Scarlett Johansson'],
      duration:    143,
      releaseDate: '2012-05-04',
      rating:      8.0,
      views:       189000,
      language:    'en',
      genreSlug:   ['action', 'adventure', 'superhero'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'Parasite',
      description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
      director:    'Bong Joon-ho',
      cast:        ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong'],
      duration:    132,
      releaseDate: '2019-11-08',
      rating:      8.5,
      views:       98000,
      language:    'ko',
      genreSlug:   ['thriller', 'drama', 'crime'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'The Mummy',
      description: 'An ancient princess is awakened from her crypt beneath the desert, bringing with her malevolence grown over millennia.',
      director:    'Lee Cronin',
      cast:        ['Tom Cruise', 'Sofia Boutella', 'Annabelle Wallis'],
      duration:    110,
      releaseDate: '2017-06-09',
      rating:      5.4,
      views:       76000,
      language:    'en',
      genreSlug:   ['action', 'adventure', 'horror'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'Joker',
      description: 'In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime.',
      director:    'Todd Phillips',
      cast:        ['Joaquin Phoenix', 'Robert De Niro', 'Zazie Beetz'],
      duration:    122,
      releaseDate: '2019-10-04',
      rating:      8.4,
      views:       145000,
      language:    'en',
      genreSlug:   ['crime', 'drama', 'thriller'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'Black Panther',
      description: 'T\'Challa returns home to Wakanda after the death of his father to take his rightful place as king, but faces a challenge from a powerful enemy.',
      director:    'Ryan Coogler',
      cast:        ['Chadwick Boseman', 'Michael B. Jordan', 'Lupita Nyong\'o'],
      duration:    134,
      releaseDate: '2018-02-16',
      rating:      7.3,
      views:       167000,
      language:    'en',
      genreSlug:   ['action', 'adventure', 'superhero'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'Get Out',
      description: 'A young African-American visits his white girlfriend\'s parents for the weekend, where his uneasiness about their reception grows into a nightmare.',
      director:    'Jordan Peele',
      cast:        ['Daniel Kaluuya', 'Allison Williams', 'Bradley Whitford'],
      duration:    104,
      releaseDate: '2017-02-24',
      rating:      7.7,
      views:       88000,
      language:    'en',
      genreSlug:   ['horror', 'thriller', 'drama'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'La La Land',
      description: 'While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.',
      director:    'Damien Chazelle',
      cast:        ['Ryan Gosling', 'Emma Stone', 'John Legend'],
      duration:    128,
      releaseDate: '2016-12-09',
      rating:      8.0,
      views:       72000,
      language:    'en',
      genreSlug:   ['romance', 'drama', 'comedy'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'Spider-Man: No Way Home',
      description: 'With Spider-Man\'s identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.',
      director:    'Jon Watts',
      cast:        ['Tom Holland', 'Zendaya', 'Benedict Cumberbatch'],
      duration:    148,
      releaseDate: '2021-12-17',
      rating:      8.2,
      views:       203000,
      language:    'en',
      genreSlug:   ['action', 'adventure', 'superhero'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'Dune',
      description: 'Feature adaptation of Frank Herbert\'s science fiction novel about the son of a noble family entrusted with the protection of the most valuable asset in the galaxy.',
      director:    'Denis Villeneuve',
      cast:        ['Timothée Chalamet', 'Rebecca Ferguson', 'Oscar Isaac', 'Zendaya'],
      duration:    155,
      releaseDate: '2021-10-22',
      rating:      8.0,
      views:       115000,
      language:    'en',
      genreSlug:   ['scifi', 'adventure', 'drama'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'Everything Everywhere All at Once',
      description: 'An aging Chinese immigrant is swept up in an insane adventure in which she alone can save existence by exploring other universes.',
      director:    'Daniel Kwan',
      cast:        ['Michelle Yeoh', 'Stephanie Hsu', 'Jamie Lee Curtis', 'Ke Huy Quan'],
      duration:    139,
      releaseDate: '2022-03-25',
      rating:      7.8,
      views:       93000,
      language:    'en',
      genreSlug:   ['scifi', 'comedy', 'action'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'Top Gun: Maverick',
      description: 'After more than thirty years of service as one of the Navy\'s top aviators, Pete Mitchell is where he belongs, pushing the envelope as a courageous test pilot.',
      director:    'Joseph Kosinski',
      cast:        ['Tom Cruise', 'Jennifer Connelly', 'Miles Teller'],
      duration:    130,
      releaseDate: '2022-05-27',
      rating:      8.3,
      views:       178000,
      language:    'en',
      genreSlug:   ['action', 'adventure', 'drama'],
      status:      ContentStatus.PUBLISHED,
    },
    {
      title:       'The Shawshank Redemption',
      description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      director:    'Frank Darabont',
      cast:        ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'],
      duration:    142,
      releaseDate: '1994-09-23',
      rating:      9.3,
      views:       142000,
      language:    'en',
      genreSlug:   ['drama', 'crime'],
      status:      ContentStatus.PUBLISHED,
    },
  ];

  let movieCount = 0;
  const createdMovies: string[] = [];
  for (const m of movieData) {
    const existing = await prisma.movie.findFirst({ where: { title: m.title } });
    if (!existing) {
      const movie = await prisma.movie.create({
        data: {
          title:       m.title,
          description: m.description,
          posterUrl:   poster(m.title),
          bannerUrl:   banner(m.title),
          duration:    m.duration,
          releaseDate: new Date(m.releaseDate),
          rating:      m.rating,
          views:       m.views,
          director:    m.director,
          cast:        m.cast,
          language:    m.language,
          status:      m.status,
          genre: {
            connect: m.genreSlug
              .filter((s) => genres[s])
              .map((s) => ({ id: genres[s] })),
          },
        },
      });
      createdMovies.push(movie.id);
      movieCount++;
    } else {
      createdMovies.push(existing.id);
    }
  }
  console.log(`✅  ${movieCount} new movies created (${movieData.length} total)`);

  // ── SERIES ──────────────────────────────────────────────
  const seriesData = [
    {
      title:       'Breaking Bad',
      description: 'A high school chemistry teacher turned methamphetamine manufacturer partners with a former student to secure his family\'s financial future.',
      director:    'Vince Gilligan',
      cast:        ['Bryan Cranston', 'Aaron Paul', 'Anna Gunn'],
      releaseDate: '2008-01-20',
      rating:      9.5,
      views:       245000,
      language:    'en',
      genreSlug:   ['crime', 'drama', 'thriller'],
      status:      ContentStatus.PUBLISHED,
      seasons:     5,
      episodesPerSeason: 8,
    },
    {
      title:       'Game of Thrones',
      description: 'Nine noble families fight for control over the mythical lands of Westeros, while an ancient enemy returns after being dormant for thousands of years.',
      director:    'David Benioff',
      cast:        ['Emilia Clarke', 'Kit Harington', 'Peter Dinklage', 'Lena Headey'],
      releaseDate: '2011-04-17',
      rating:      9.2,
      views:       312000,
      language:    'en',
      genreSlug:   ['fantasy', 'drama', 'adventure'],
      status:      ContentStatus.PUBLISHED,
      seasons:     8,
      episodesPerSeason: 6,
    },
    {
      title:       'Stranger Things',
      description: 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.',
      director:    'The Duffer Brothers',
      cast:        ['Millie Bobby Brown', 'Finn Wolfhard', 'Winona Ryder'],
      releaseDate: '2016-07-15',
      rating:      8.7,
      views:       198000,
      language:    'en',
      genreSlug:   ['scifi', 'horror', 'drama'],
      status:      ContentStatus.PUBLISHED,
      seasons:     4,
      episodesPerSeason: 8,
    },
    {
      title:       'The Crown',
      description: 'Follows the political rivalries and romance of Queen Elizabeth II\'s reign and the events that shaped the second half of the 20th century.',
      director:    'Peter Morgan',
      cast:        ['Claire Foy', 'Olivia Colman', 'Imelda Staunton'],
      releaseDate: '2016-11-04',
      rating:      8.6,
      views:       87000,
      language:    'en',
      genreSlug:   ['drama'],
      status:      ContentStatus.PUBLISHED,
      seasons:     6,
      episodesPerSeason: 10,
    },
    {
      title:       'Money Heist',
      description: 'An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history — stealing 2.4 billion euros from the Royal Mint of Spain.',
      director:    'Álex Pina',
      cast:        ['Álvaro Morte', 'Itziar Ituño', 'Úrsula Corberó'],
      releaseDate: '2017-05-02',
      rating:      8.2,
      views:       167000,
      language:    'es',
      genreSlug:   ['crime', 'thriller', 'action'],
      status:      ContentStatus.PUBLISHED,
      seasons:     5,
      episodesPerSeason: 8,
    },
    {
      title:       'Squid Game',
      description: 'Hundreds of cash-strapped players accept a strange invitation to compete in children\'s games. Inside, a deadly game awaits to determine one winner who takes the prize.',
      director:    'Hwang Dong-hyuk',
      cast:        ['Lee Jung-jae', 'Park Hae-soo', 'HoYeon Jung'],
      releaseDate: '2021-09-17',
      rating:      8.0,
      views:       289000,
      language:    'ko',
      genreSlug:   ['thriller', 'drama', 'action'],
      status:      ContentStatus.PUBLISHED,
      seasons:     2,
      episodesPerSeason: 9,
    },
    {
      title:       'The Witcher',
      description: 'Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.',
      director:    'Lauren Schmidt Hissrich',
      cast:        ['Henry Cavill', 'Anya Chalotra', 'Freya Allan'],
      releaseDate: '2019-12-20',
      rating:      8.2,
      views:       134000,
      language:    'en',
      genreSlug:   ['fantasy', 'action', 'adventure'],
      status:      ContentStatus.PUBLISHED,
      seasons:     3,
      episodesPerSeason: 8,
    },
    {
      title:       'Erma',
      description: 'A supernatural thriller following a girl who discovers dark secrets about her family\'s past that threaten to consume her present.',
      director:    'Sarah Connolly',
      cast:        ['Aisha Kadri', 'Emmanuel Nkosi', 'Lena Müller'],
      releaseDate: '2025-03-10',
      rating:      7.9,
      views:       56000,
      language:    'en',
      genreSlug:   ['horror', 'thriller', 'drama'],
      status:      ContentStatus.PUBLISHED,
      seasons:     1,
      episodesPerSeason: 12,
    },
  ];

  let seriesCount = 0;
  for (const s of seriesData) {
    const existing = await prisma.series.findFirst({ where: { title: s.title } });
    if (!existing) {
      const series = await prisma.series.create({
        data: {
          title:       s.title,
          description: s.description,
          posterUrl:   poster(s.title),
          bannerUrl:   banner(s.title),
          releaseDate: new Date(s.releaseDate),
          rating:      s.rating,
          views:       s.views,
          director:    s.director,
          cast:        s.cast,
          language:    s.language,
          status:      s.status,
          genre: {
            connect: s.genreSlug
              .filter((slug) => genres[slug])
              .map((slug) => ({ id: genres[slug] })),
          },
        },
      });

      // Create seasons and episodes for each series
      const episodeInserts = [];
      for (let season = 1; season <= s.seasons; season++) {
        // Create the Season record first
        const createdSeason = await prisma.season.upsert({
          where: { seriesId_seasonNumber: { seriesId: series.id, seasonNumber: season } },
          update: {},
          create: {
            seriesId:     series.id,
            seasonNumber: season,
            title:        `Season ${season}`,
            description:  `Season ${season} of ${s.title}`,
            releaseDate:  new Date(s.releaseDate),
          },
        });

        for (let ep = 1; ep <= s.episodesPerSeason; ep++) {
          episodeInserts.push(
            prisma.episode.upsert({
              where: {
                seriesId_seasonNumber_episodeNumber: {
                  seriesId: series.id,
                  seasonNumber: season,
                  episodeNumber: ep,
                },
              },
              update: {},
              create: {
                seriesId:      series.id,
                seasonId:      createdSeason.id,
                title:         `S${season}E${String(ep).padStart(2, '0')} — ${s.title}`,
                description:   `Season ${season}, Episode ${ep}`,
                seasonNumber:  season,
                episodeNumber: ep,
                duration:      42,
                releaseDate:   new Date(s.releaseDate),
                status:        'PUBLISHED',
              },
            }),
          );
        }
      }
      await Promise.all(episodeInserts);
      seriesCount++;
    }
  }
  console.log(`✅  ${seriesCount} new series created (${seriesData.length} total) with episodes`);

  // ── NOTIFICATIONS for demo user ─────────────────────────
  const notifCount = await prisma.notification.count({ where: { userId: demo.id } });
  if (notifCount === 0) {
    await prisma.notification.createMany({
      data: [
        {
          userId:  demo.id,
          title:   'Welcome to Streaming Platform!',
          message: 'Start exploring thousands of movies and series available for free.',
          type:    'SYSTEM',
          isRead:  false,
        },
        {
          userId:  demo.id,
          title:   'New Release: Erma',
          message: 'The supernatural thriller Erma is now available to stream.',
          type:    'NEW_RELEASE',
          isRead:  false,
        },
        {
          userId:  demo.id,
          title:   'Trending Now',
          message: 'Spider-Man: No Way Home is trending with 200k+ views this week.',
          type:    'SYSTEM',
          isRead:  true,
        },
      ],
    });
    console.log('✅  Demo notifications created');
  }

  // ── SAMPLE REVIEWS ──────────────────────────────────────
  const darkKnightId = await prisma.movie.findFirst({ where: { title: 'The Dark Knight' }, select: { id: true } });
  if (darkKnightId) {
    const reviewExists = await prisma.review.findFirst({ where: { userId: demo.id, movieId: darkKnightId.id } });
    if (!reviewExists) {
      await prisma.review.create({
        data: {
          userId:  demo.id,
          movieId: darkKnightId.id,
          rating:  5,
          title:   'An absolute masterpiece',
          content: 'Heath Ledger\'s performance as the Joker is one of the greatest in cinema history. The film transcends the superhero genre entirely.',
          helpful: 24,
        },
      });
      console.log('✅  Sample review created');
    }
  }

  // ── ADMIN SAMPLE WATCHLIST ───────────────────────────────
  if (createdMovies.length > 0) {
    const wlCount = await prisma.watchlist.count({ where: { userId: admin.id } });
    if (wlCount === 0) {
      await prisma.watchlist.createMany({
        data: createdMovies.slice(0, 5).map((movieId) => ({
          userId:  admin.id,
          movieId,
        })),
        skipDuplicates: true,
      });
      console.log('✅  Admin watchlist sample created');
    }
  }

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✨  Seed completed successfully!\n');
  console.log('  🔑  Admin Login:');
  console.log('      Email:    admin@streaming.local');
  console.log('      Password: Admin@123456\n');
  console.log('  👤  Demo User:');
  console.log('      Email:    demo@streaming.local');
  console.log('      Password: User@123456');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

main()
  .catch((e) => {
    console.error('❌  Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
