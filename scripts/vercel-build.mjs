/* global process */
import { spawnSync } from 'node:child_process'

const isWindows = process.platform === 'win32'

function runStep(label, command, args) {
  console.log(`[vercel-build] ${label}...`)
  const result = isWindows
    ? spawnSync(`${command}.cmd ${args.join(' ')}`, {
        stdio: 'inherit',
        shell: true,
      })
    : spawnSync(command, args, {
        stdio: 'inherit',
      })

  if (result.error) {
    console.error(`[vercel-build] Failed to start "${label}":`, result.error.message)
    process.exit(1)
  }

  if (result.status !== 0) {
    console.error(`[vercel-build] Step "${label}" failed with exit code ${result.status ?? 1}.`)
    process.exit(result.status ?? 1)
  }
}

function assertNonLocalhostUrl(envName, value) {
  try {
    const parsed = new URL(value)
    const host = parsed.hostname.toLowerCase()
    if (host === 'localhost' || host === '127.0.0.1' || host === '::1') {
      console.error(`[vercel-build] ERROR: Refusing to run production step against a localhost ${envName}.`)
      process.exit(1)
    }
  } catch {
    // Allow Prisma CLI / pg driver to handle non-standard URL formats without logging secret values.
  }
}

function assertSafeProductionDatabaseUrls() {
  const databaseUrl = process.env.DATABASE_URL?.trim()
  if (!databaseUrl) {
    console.error('[vercel-build] ERROR: DATABASE_URL must be set when VERCEL_ENV=production.')
    process.exit(1)
  }
  assertNonLocalhostUrl('DATABASE_URL', databaseUrl)

  const pooledUrl = process.env.DATABASE_URL_POOLED?.trim()
  if (pooledUrl) {
    assertNonLocalhostUrl('DATABASE_URL_POOLED', pooledUrl)
  }
}

const vercelEnv = process.env.VERCEL_ENV
const runProductionSeed = process.env.RUN_PRODUCTION_SEED === 'true'

// 1. Always generate Prisma Client before TypeScript compilation / Vite build.
runStep('Generating Prisma Client', 'npx', ['prisma', 'generate'])

// 2. Run production database migrations (and optional one-time seed) ONLY on Vercel Production deployments.
if (vercelEnv === 'production') {
  assertSafeProductionDatabaseUrls()

  // prisma.config.ts reads direct DATABASE_URL (not DATABASE_URL_POOLED).
  runStep('Deploying Prisma migrations (production)', 'npx', ['prisma', 'migrate', 'deploy'])

  // Seed runs ONLY when both VERCEL_ENV === "production" and RUN_PRODUCTION_SEED === "true".
  // prisma/seed.ts imports server/db.ts, which prefers DATABASE_URL_POOLED ?? DATABASE_URL.
  if (runProductionSeed) {
    runStep('Running one-time production seed (prisma/seed.ts)', 'npm', ['run', 'db:seed'])
  } else {
    console.log('[vercel-build] Skipping production seed (RUN_PRODUCTION_SEED !== "true").')
  }
} else {
  console.log(
    `[vercel-build] Skipping prisma migrate deploy and production seed (VERCEL_ENV="${vercelEnv ?? 'unset'}").`
  )
}

// 3. Build frontend SPA bundle with Vite.
runStep('Building Vite production bundle', 'npm', ['run', 'build'])
