import type { Character, Episode, Info } from 'rickmortyapi'
import { RETRY_DELAYS_MS } from './constants'
import type { CharacterQuery } from './types'

// The `rickmortyapi` package is used only for its types: its functions request URLs with
// a double slash (`/api/character//1`), which the API answers with 404.
const BASE_URL = 'https://rickandmortyapi.com/api'

export class ApiError extends Error {
  readonly status: number

  constructor(status: number) {
    super(`Request failed with status ${status}`)
    this.name = 'ApiError'
    this.status = status
  }
}

export function isNotFound(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404
}

/**
 * The API limits how many requests one user can make. Its 429 responses have no CORS
 * headers, so the browser reports them as a network error (TypeError) without a status.
 */
function isTemporary(error: unknown): boolean {
  return error instanceof TypeError || (error instanceof ApiError && error.status === 429)
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, { signal })
      if (!response.ok) throw new ApiError(response.status)
      return await response.json()
    } catch (error) {
      const delay = RETRY_DELAYS_MS[attempt]
      if (delay === undefined || !isTemporary(error)) throw error
      await new Promise((resolve) => setTimeout(resolve, delay))
      signal?.throwIfAborted()
    }
  }
}

export async function fetchCharacters({ page, name, species }: CharacterQuery, signal?: AbortSignal) {
  const params = new URLSearchParams({ page: String(page) })
  if (name) params.set('name', name)
  if (species) params.set('species', species)

  try {
    const { results = [], info } = await getJson<Info<Character[]>>(
      `${BASE_URL}/character/?${params}`,
      signal,
    )
    return { results, pages: info?.pages ?? 0 }
  } catch (error) {
    // The API answers 404 when no character matches the filters.
    if (isNotFound(error)) return { results: [], pages: 0 }
    throw error
  }
}

export function fetchCharacter(id: number, signal?: AbortSignal) {
  return getJson<Character>(`${BASE_URL}/character/${id}`, signal)
}

/** Characters reference their episodes by full URL. */
export function fetchEpisode(url: string, signal?: AbortSignal) {
  return getJson<Episode>(url, signal)
}
