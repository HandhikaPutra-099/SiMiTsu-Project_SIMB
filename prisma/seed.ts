import { prisma } from '../server/db'
import { tsunamiEvents } from '../src/data/tsunamiEvents.js'

async function main() {
  for (const event of tsunamiEvents) {
    await prisma.tsunamiEvent.upsert({
      where: { id: event.id },
      create: event,
      update: {
        year: event.year,
        name: event.name,
        mag: event.mag,
        height: event.height,
        victims: event.victims,
        cause: event.cause,
        lat: event.lat,
        lng: event.lng,
      },
    })
  }

  console.log(`Seed selesai: ${tsunamiEvents.length} arsip tsunami tersimpan di PostgreSQL.`)
}

main()
  .catch((error) => {
    console.error('Seed database gagal:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
