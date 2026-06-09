import { PrismaClient, UserRole, ContentStatus, NotificationType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting enhanced database seed...');

  // Clear existing data (optional - comment out if you want to keep existing data)
  await prisma.comment.deleteMany();
  await prisma.rating.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.watchHistory.deleteMany();
  await prisma.watchlist.deleteMany();
  await prisma.episode.deleteMany();
  await prisma.movie.deleteMany();
  await prisma.series.deleteMany();
  await prisma.genre.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // Create test users
  const hashedPassword = await bcrypt.hash('password123', 12);
  
  const testUser = await prisma.user.create({
    data: {
      email: 'test@example.com',
      username: 'testuser',
      password: hashedPassword,
      firstName: 'Test',
      lastName: 'User',
      role: UserRole.USER,
      emailVerified: true,
    },
  });

  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      username: 'admin',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: UserRole.ADMIN,
      emailVerified: true,
    },
  });

  console.log('✅ Users created');

  // Create categories
  const categoryAction = await prisma.category.create({
    data: {
      name: 'Action & Adventure',
      slug: 'action-adventure',
      description: 'High-octane action and thrilling adventures',
      icon: '⚡',
    },
  });

  const categoryDrama = await prisma.category.create({
    data: {
      name: 'Drama',
      slug: 'drama',
      description: 'Emotional and compelling stories',
      icon: '🎭',
    },
  });

  const categoryComedy = await prisma.category.create({
    data: {
      name: 'Comedy',
      slug: 'comedy',
      description: 'Laugh-out-loud funny content',
      icon: '😄',
    },
  });

  console.log('✅ Categories created');

  // Create genres
  const genreAction = await prisma.genre.create({
    data: { name: 'Action', slug: 'action', categoryId: categoryAction.id },
  });

  const genreDrama = await prisma.genre.create({
    data: { name: 'Drama', slug: 'drama', categoryId: categoryDrama.id },
  });

  const genreComedy = await prisma.genre.create({
    data: { name: 'Comedy', slug: 'comedy', categoryId: categoryComedy.id },
  });

  const genreThriller = await prisma.genre.create({
    data: { name: 'Thriller', slug: 'thriller', categoryId: categoryAction.id },
  });

  const genreSciFi = await prisma.genre.create({
    data: { name: 'Sci-Fi', slug: 'sci-fi', categoryId: categoryAction.id },
  });

  console.log('✅ Genres created');

  // Create movies with real-looking data
  const movie1 = await prisma.movie.create({
    data: {
      title: 'The Last Guardian',
      description: 'In a post-apocalyptic world, a lone warrior must protect the last remnants of humanity from an ancient evil that has awakened.',
      posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&h=450&fit=crop',
      bannerUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&h=1080&fit=crop',
      trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      duration: 142,
      releaseDate: new Date('2024-03-15'),
      rating: 8.5,
      views: 1250000,
      director: 'Sarah Chen',
      cast: ['Michael Storm', 'Elena Rodriguez', 'James Park'],
      language: 'en',
      subtitles: ['en', 'fr', 'es', 'de'],
      status: ContentStatus.PUBLISHED,
      genre: { connect: [{ id: genreAction.id }, { id: genreSciFi.id }] },
    },
  });

  const movie2 = await prisma.movie.create({
    data: {
      title: 'Echoes of Tomorrow',
      description: 'A brilliant scientist discovers a way to communicate with her future self, but the messages she receives threaten everything she knows.',
      posterUrl: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=300&h=450&fit=crop',
      bannerUrl: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=1920&h=1080&fit=crop',
      trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      duration: 118,
      releaseDate: new Date('2024-02-20'),
      rating: 9.2,
      views: 2100000,
      director: 'Marcus Williams',
      cast: ['Julia Anderson', 'David Kim', 'Sophia Martinez'],
      language: 'en',
      subtitles: ['en', 'fr', 'es'],
      status: ContentStatus.PUBLISHED,
      genre: { connect: [{ id: genreSciFi.id }, { id: genreThriller.id }] },
    },
  });

  const movie3 = await prisma.movie.create({
    data: {
      title: 'Summer of Laughter',
      description: 'Four friends reunite for one epic summer vacation that turns into a hilarious adventure filled with unexpected surprises.',
      posterUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&h=450&fit=crop',
      bannerUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&h=1080&fit=crop',
      trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      duration: 102,
      releaseDate: new Date('2024-06-01'),
      rating: 7.8,
      views: 890000,
      director: 'Lisa Thompson',
      cast: ['Chris Evans', 'Emma Stone', 'Ryan Reynolds', 'Jennifer Lawrence'],
      language: 'en',
      subtitles: ['en', 'fr'],
      status: ContentStatus.PUBLISHED,
      genre: { connect: [{ id: genreComedy.id }] },
    },
  });

  const movie4 = await prisma.movie.create({
    data: {
      title: 'The Silent Storm',
      description: 'When a devastating hurricane hits a coastal town, a family must navigate through the chaos to survive and reunite.',
      posterUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=300&h=450&fit=crop',
      bannerUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920&h=1080&fit=crop',
      trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      duration: 135,
      releaseDate: new Date('2024-01-10'),
      rating: 8.1,
      views: 1560000,
      director: 'Robert Johnson',
      cast: ['Tom Hanks', 'Sandra Bullock', 'Morgan Freeman'],
      language: 'en',
      subtitles: ['en', 'fr', 'es', 'de'],
      status: ContentStatus.PUBLISHED,
      genre: { connect: [{ id: genreDrama.id }, { id: genreAction.id }] },
    },
  });

  const movie5 = await prisma.movie.create({
    data: {
      title: 'Code Red',
      description: 'A cybersecurity expert races against time to stop a global cyberattack that could bring down the world\'s financial systems.',
      posterUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300&h=450&fit=crop',
      bannerUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&h=1080&fit=crop',
      trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      duration: 128,
      releaseDate: new Date('2024-04-05'),
      rating: 7.9,
      views: 1020000,
      director: 'Alex Turner',
      cast: ['Chris Pine', 'Gal Gadot', 'Idris Elba'],
      language: 'en',
      subtitles: ['en', 'fr', 'es'],
      status: ContentStatus.PUBLISHED,
      genre: { connect: [{ id: genreThriller.id }, { id: genreAction.id }] },
    },
  });

  console.log('✅ Movies created (5)');

  // Create a series
  const series1 = await prisma.series.create({
    data: {
      title: 'Dark Waters',
      description: 'A detective investigates a series of mysterious disappearances in a small coastal town with dark secrets.',
      posterUrl: 'https://images.unsplash.com/photo-1574267432644-f297895ca6b8?w=300&h=450&fit=crop',
      bannerUrl: 'https://images.unsplash.com/photo-1574267432644-f297895ca6b8?w=1920&h=1080&fit=crop',
      trailerUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      releaseDate: new Date('2024-01-15'),
      rating: 8.7,
      views: 3200000,
      director: 'David Lynch Jr.',
      cast: ['Matthew McConaughey', 'Kate Winslet', 'Benedict Cumberbatch'],
      language: 'en',
      status: ContentStatus.PUBLISHED,
      genre: { connect: [{ id: genreThriller.id }, { id: genreDrama.id }] },
    },
  });

  // Create episodes
  const episodeTitles = ['Arrival', 'Discovery', 'Secrets', 'Betrayal', 'Truth', 'Consequences', 'Redemption', 'Finale'];
  for (let i = 1; i <= 8; i++) {
    await prisma.episode.create({
      data: {
        seriesId: series1.id,
        title: `Episode ${i}: ${episodeTitles[i - 1]}`,
        description: `In episode ${i}, the mystery deepens as new clues emerge...`,
        episodeNumber: i,
        seasonNumber: 1,
        duration: 45 + Math.floor(Math.random() * 10),
        releaseDate: new Date(`2024-01-${15 + i}`),
      },
    });
  }

  console.log('✅ Series and episodes created');

  // Create ratings
  await prisma.rating.create({
    data: { userId: testUser.id, movieId: movie1.id, rating: 9 },
  });
  await prisma.rating.create({
    data: { userId: testUser.id, movieId: movie2.id, rating: 10 },
  });

  console.log('✅ Sample ratings created');

  // Create comments
  await prisma.comment.create({
    data: {
      userId: testUser.id,
      movieId: movie1.id,
      content: 'Amazing movie! The cinematography was breathtaking and the story kept me on the edge of my seat.',
      likes: 42,
    },
  });

  console.log('✅ Sample comments created');

  // Create watchlist
  await prisma.watchlist.create({
    data: { userId: testUser.id, movieId: movie3.id },
  });

  console.log('✅ Sample watchlist created');

  // Create notification
  await prisma.notification.create({
    data: {
      userId: testUser.id,
      title: 'Welcome to Streaming Platform',
      message: 'Start exploring thousands of movies and series!',
      type: NotificationType.NEW_RELEASE,
      isRead: false,
    },
  });

  console.log('✅ Sample notifications created');

  // Create analytics
  await prisma.analytics.create({
    data: {
      date: new Date(),
      totalViews: 12500000,
      totalWatchTime: 3600000,
      activeUsers: 45000,
      newUsers: 1200,
    },
  });

  console.log('✅ Analytics created');

  console.log('\n🎉 Enhanced seed completed successfully!');
  console.log('\n📊 Summary:');
  console.log('- Users: 2 (1 regular, 1 admin)');
  console.log('- Categories: 3');
  console.log('- Genres: 5');
  console.log('- Movies: 5');
  console.log('- Series: 1 (with 8 episodes)');
  console.log('- Ratings: 2');
  console.log('- Comments: 1');
  console.log('- Watchlist items: 1');
  console.log('- Notifications: 1');
  console.log('\n🔑 Test Credentials:');
  console.log('User: test@example.com / password123');
  console.log('Admin: admin@example.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
