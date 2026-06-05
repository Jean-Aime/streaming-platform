import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create test user
  const hashedPassword = await bcrypt.hash('password123', 10);
  const user = await prisma.user.create({
    data: {
      email: 'test@example.com',
      username: 'testuser',
      password: hashedPassword,
      firstName: 'Test',
      lastName: 'User',
      role: 'USER',
    },
  });
  console.log('✅ Test user created:', user.email);

  // Create test categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Action',
        slug: 'action',
        description: 'Action-packed movies',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Drama',
        slug: 'drama',
        description: 'Dramatic films',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Comedy',
        slug: 'comedy',
        description: 'Funny movies',
      },
    }),
  ]);
  console.log('✅ Categories created:', categories.length);

  // Create test genres
  const genres = await Promise.all([
    prisma.genre.create({
      data: {
        name: 'Superhero',
        slug: 'superhero',
        categoryId: categories[0].id,
      },
    }),
    prisma.genre.create({
      data: {
        name: 'Crime',
        slug: 'crime',
        categoryId: categories[1].id,
      },
    }),
    prisma.genre.create({
      data: {
        name: 'Romantic Comedy',
        slug: 'romantic-comedy',
        categoryId: categories[2].id,
      },
    }),
  ]);
  console.log('✅ Genres created:', genres.length);

  // Create test movies
  const movies = await Promise.all([
    prisma.movie.create({
      data: {
        title: 'The Avengers',
        description: 'A team of superheroes save the world',
        posterUrl: 'https://via.placeholder.com/300x450?text=Avengers',
        bannerUrl: 'https://via.placeholder.com/1920x1080?text=Avengers',
        duration: 143,
        releaseDate: new Date('2012-05-04'),
        director: 'Joss Whedon',
        cast: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo'],
        language: 'en',
        status: 'PUBLISHED',
        genre: {
          connect: [{ id: genres[0].id }],
        },
      },
    }),
    prisma.movie.create({
      data: {
        title: 'The Dark Knight',
        description: 'A vigilante fights crime in Gotham',
        posterUrl: 'https://via.placeholder.com/300x450?text=DarkKnight',
        bannerUrl: 'https://via.placeholder.com/1920x1080?text=DarkKnight',
        duration: 152,
        releaseDate: new Date('2008-07-18'),
        director: 'Christopher Nolan',
        cast: ['Christian Bale', 'Heath Ledger'],
        language: 'en',
        status: 'PUBLISHED',
        genre: {
          connect: [{ id: genres[1].id }],
        },
      },
    }),
    prisma.movie.create({
      data: {
        title: 'Notting Hill',
        description: 'A bookshop owner falls for a famous actress',
        posterUrl: 'https://via.placeholder.com/300x450?text=NottingHill',
        bannerUrl: 'https://via.placeholder.com/1920x1080?text=NottingHill',
        duration: 124,
        releaseDate: new Date('1999-05-28'),
        director: 'Roger Michell',
        cast: ['Hugh Grant', 'Julia Roberts'],
        language: 'en',
        status: 'PUBLISHED',
        genre: {
          connect: [{ id: genres[2].id }],
        },
      },
    }),
  ]);
  console.log('✅ Movies created:', movies.length);

  console.log('✨ Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
