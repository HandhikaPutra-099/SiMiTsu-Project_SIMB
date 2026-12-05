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

function assertSafeProductionDatabaseUrl() {
  const databaseUrl = process.env.DATABASE_URL?.trim()
  if (!databaseUrl) {
    console.error('[vercel-build] ERROR: DATABASE_URL must be set when VERCEL_ENV=production.')
    process.exit(1)
  }

  try {
    const parsed = new URL(databaseUrl)
    const host = parsed.hostname.toLowerCase()
    if (host === 'localhost' || host === '127.0.0.1' || host === '::1') {
      console.error('[vercel-build] ERROR: Refusing to run production migration against a localhost DATABASE_URL.')
      process.exit(1)
    }
  } catch {
    // Allow Prisma CLI to handle non-standard URL formats without logging the secret value.
  }
}

const vercelEnv = process.env.VERCEL_ENV

// 1. Always generate Prisma Client before TypeScript compilation / Vite build.
runStep('Generating Prisma Client', 'npx', ['prisma', 'generate'])

// 2. Run production database migrations ONLY on Vercel Production deployments.
//    prisma.config.ts reads direct DATABASE_URL (not DATABASE_URL_POOLED).
if (vercelEnv === 'production') {
  assertSafeProductionDatabaseUrl()
  runStep('Deploying Prisma migrations (production)', 'npx', ['prisma', 'migrate', 'deploy'])
} else {
  console.log(
    `[vercel-build] Skipping prisma migrate deploy (VERCEL_ENV="${vercelEnv ?? 'unset'}").`
  )
}

// 3. Build frontend SPA bundle with Vite.
runStep('Building Vite production bundle', 'npm', ['run', 'build'])
