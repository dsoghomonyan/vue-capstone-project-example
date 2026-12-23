import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchCharacters } from '~/utils/api'
import { listResponse, makeCharacter, mockFetch } from './helpers'

const query = { page: 1, name: '', species: '' }

describe('fetchCharacters', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('sends the page and only the filters that are set', async () => {
    const fetch = mockFetch(() => listResponse([makeCharacter()], 3))

    const { results, pages } = await fetchCharacters({ page: 2, name: 'rick', species: '' })

    expect(fetch.mock.calls[0]![0]).toBe(
      'https://rickandmortyapi.com/api/character/?page=2&name=rick',
    )
    expect(results).toHaveLength(1)
    expect(pages).toBe(3)
  })

  it('treats 404 as an empty result', async () => {
    mockFetch(() => new Response('{}', { status: 404 }))
    await expect(fetchCharacters(query)).resolves.toEqual({ results: [], pages: 0 })
  })

  it('throws on other errors', async () => {
    mockFetch(() => new Response('', { status: 500 }))
    await expect(fetchCharacters(query)).rejects.toThrow('500')
  })

  it('retries when the API limits the number of requests', async () => {
    vi.useFakeTimers()
    const fetch = mockFetch(() => listResponse([makeCharacter()]))
    // This is how the browser reports the API's 429 response.
    fetch.mockRejectedValueOnce(new TypeError('Failed to fetch'))
    fetch.mockResolvedValueOnce(new Response('', { status: 429 }))

    const [{ results }] = await Promise.all([fetchCharacters(query), vi.runAllTimersAsync()])

    expect(results).toHaveLength(1)
    expect(fetch).toHaveBeenCalledTimes(3)
  })

  it('gives up when the retries do not help', async () => {
    vi.useFakeTimers()
    const fetch = mockFetch(() => Promise.reject(new TypeError('Failed to fetch')))

    await Promise.all([
      expect(fetchCharacters(query)).rejects.toThrow('Failed to fetch'),
      vi.runAllTimersAsync(),
    ])

    expect(fetch).toHaveBeenCalledTimes(4)
  })

  it('stops retrying once the request is cancelled', async () => {
    vi.useFakeTimers()
    const fetch = mockFetch(() => Promise.reject(new TypeError('Failed to fetch')))
    const controller = new AbortController()
    setTimeout(() => controller.abort(), 500)

    await Promise.all([
      expect(fetchCharacters(query, controller.signal)).rejects.toThrow(/abort/i),
      vi.runAllTimersAsync(),
    ])

    expect(fetch).toHaveBeenCalledTimes(1)
  })
})
