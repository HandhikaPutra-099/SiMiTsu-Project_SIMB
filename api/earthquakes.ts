import { handleEarthquakes, toJsonResponse } from '../server/handlers.js'

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url)
  const forceRefresh = url.searchParams.get('refresh') === '1'
  const result = await handleEarthquakes(forceRefresh)
  return toJsonResponse(result)
}
