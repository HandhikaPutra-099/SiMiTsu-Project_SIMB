import { handleHealth, toJsonResponse } from '../server/handlers'

export async function GET(): Promise<Response> {
  const result = await handleHealth()
  return toJsonResponse(result)
}
