import type { Character } from 'rickmortyapi'
import { vi } from 'vitest'

export function makeCharacter(overrides: Partial<Character> = {}): Character {
  const place = { name: 'Citadel of Ricks', url: '' }
  return {
    id: 1,
    name: 'Rick Sanchez',
    species: 'Human',
    status: 'Alive',
    type: '',
    gender: 'Male',
    image: 'https://example.com/1.jpeg',
    origin: place,
    location: place,
    episode: ['https://example.com/api/episode/1', 'https://example.com/api/episode/2'],
    url: '',
    created: '',
    ...overrides,
  }
}

export function listResponse(results: Character[], pages = 1) {
  return Response.json({ info: { count: results.length, pages }, results })
}

/** Replaces `fetch`; the handler decides the answer by URL. */
export function mockFetch(handler: (url: URL) => Response | Promise<Response>) {
  const mock = vi.fn<(url: string) => Promise<Response>>(async (url) => handler(new URL(url)))
  vi.stubGlobal('fetch', mock)
  return mock
}
