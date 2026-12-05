import { handleTsunamiEvents, toJsonResponse } from '../server/handlers'

export async function GET(): Promise<Response> {
  const result = await handleTsunamiEvents()
  return toJsonResponse(result)
}
