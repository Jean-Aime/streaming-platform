/**
 * One-time migration: create Season records for all series that have episodes
 * but no seasons yet (from before the Season model was added).
 */
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('🔧  Migrating episodes → seasons...');

  // Get all series with episodes but no seasons
  const allSeries = await prisma.series.findMany({
    include: {
      seasons:  { select: { id: true, seasonNumber: true } },
      episodes: { select: { id: true, seasonNumber: true, episodeNumber: true, releaseDate: true } },
    },
  });

  let created = 0;
  let linked  = 0;

  for (const s of allSeries) {
    if (s.seasons.length > 0) { console.log(`  ⏭  ${s.title} — already has ${s.seasons.length} season(s)`); continue; }
    if (s.episodes.length === 0) { continue; }

    // Group episodes by season number
    const bySeasonMap: Record<number, typeof s.episodes> = {};
    for (const ep of s.episodes) {
      if (!bySeasonMap[ep.seasonNumber]) bySeasonMap[ep.seasonNumber] = [];
      bySeasonMap[ep.seasonNumber].push(ep);
    }

    for (const [seasonNumStr, episodes] of Object.entries(bySeasonMap)) {
      const seasonNumber = Number(seasonNumStr);
      const earliest     = episodes.reduce((min, e) => e.releaseDate < min ? e.releaseDate : min, episodes[0].releaseDate);

      // Create the season
      const season = await prisma.season.upsert({
        where:  { seriesId_seasonNumber: { seriesId: s.id, seasonNumber } },
        update: {},
        create: {
          seriesId:     s.id,
          seasonNumber,
          title:        `Season ${seasonNumber}`,
          description:  `Season ${seasonNumber} of ${s.title}`,
          releaseDate:  earliest,
          status:       'PUBLISHED',
        },
      });
      created++;

      // Link all episodes of this season to the new season record
      await prisma.episode.updateMany({
        where: { seriesId: s.id, seasonNumber },
        data:  { seasonId: season.id, status: 'PUBLISHED' },
      });
      linked += episodes.length;
    }
    console.log(`  ✅  ${s.title} — created ${Object.keys(bySeasonMap).length} season(s), linked ${s.episodes.length} episode(s)`);
  }

  console.log(`\n✨  Done: ${created} seasons created, ${linked} episodes linked`);
}

main()
  .catch((e) => { console.error('❌', e); process.exit(1); })
  .finally(() => prisma.$disconnect());
