import { handleTsunamiEvents, toJsonResponse } from '../server/handlers.js'

export async function GET(): Promise<Response> {
  const result = await handleTsunamiEvents()
  return toJsonResponse(result)
}
