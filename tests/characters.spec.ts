import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useCharactersStore } from '~/stores/characters'
import { listResponse, makeCharacter, mockFetch } from './helpers'

const query = { page: 1, name: '', species: '' }

describe('characters store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('does not request the same list twice', async () => {
    const fetch = mockFetch(() => listResponse([makeCharacter()]))
    const store = useCharactersStore()
    await store.load(query)
    await store.load(query)

    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it('ignores a slow response when a newer request was made', async () => {
    let answerSlow!: (response: Response) => void
    mockFetch((url) =>
      url.searchParams.get('name') === 'slow'
        ? new Promise((resolve) => (answerSlow = resolve))
        : listResponse([makeCharacter({ name: 'New' })]),
    )
    const store = useCharactersStore()
    const slow = store.load({ ...query, name: 'slow' })
    await store.load({ ...query, name: 'new' })
    answerSlow(listResponse([makeCharacter({ name: 'Old' })]))
    await slow

    expect(store.characters.map(({ name }) => name)).toEqual(['New'])
    expect(store.isLoading).toBe(false)
  })

  it('reports an error and recovers on retry', async () => {
    mockFetch(() => new Response('', { status: 500 }))
    const store = useCharactersStore()
    await store.load(query)
    expect(store.hasError).toBe(true)
    expect(store.isLoading).toBe(false)

    mockFetch(() => listResponse([makeCharacter()]))
    await store.load(query)
    expect(store.hasError).toBe(false)
    expect(store.characters).toHaveLength(1)
  })
})
