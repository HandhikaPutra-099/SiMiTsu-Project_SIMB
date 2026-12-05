import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client.js'

const pooledUrl = process.env.DATABASE_URL_POOLED?.trim() || undefined
const directUrl = process.env.DATABASE_URL?.trim() || undefined
const connectionString = pooledUrl ?? directUrl

if (!connectionString) {
  throw new Error(
    'DATABASE_URL_POOLED atau DATABASE_URL belum diatur. Salin .env.example menjadi .env lalu isi koneksi PostgreSQL.'
  )
}

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient
}

function createPrismaClient() {
  const adapter = new PrismaPg({ connectionString })
  return new PrismaClient({ adapter })
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()
globalForPrisma.prisma = prisma
