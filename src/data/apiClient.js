const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')

async function request(path, options = {}) {
  let response

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        Accept: 'application/json',
        ...options.headers,
      },
    })
  } catch {
    throw new Error('Tidak dapat terhubung ke server SiMiTsu. Pastikan server API sedang berjalan.')
  }

  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(payload?.error ?? `Permintaan gagal dengan status ${response.status}.`)
  }

  return payload
}

export function fetchTsunamiEvents() {
  return request('/api/tsunami-events')
}

export function fetchEarthquakeOverview({ refresh = false } = {}) {
  return request(`/api/earthquakes${refresh ? '?refresh=1' : ''}`)
}
