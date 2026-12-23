import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { STORAGE_KEY, useFavouritesStore } from '~/stores/favourites'
import { makeCharacter } from './helpers'

const card = {
  id: 1,
  name: 'Rick Sanchez',
  species: 'Human',
  status: 'Alive' as const,
  image: 'https://example.com/1.jpeg',
}

describe('favourites store', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('adds a character and saves only the card data', () => {
    const store = useFavouritesStore()
    store.toggle(makeCharacter())

    expect(store.count).toBe(1)
    expect(store.isFavourite(1)).toBe(true)
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual([card])
  })

  it('removes a character that was already added', () => {
    const store = useFavouritesStore()
    store.toggle(card)
    store.toggle(card)

    expect(store.count).toBe(0)
    expect(localStorage.getItem(STORAGE_KEY)).toBe('[]')
  })

  it('restores saved characters', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([card]))
    expect(useFavouritesStore().favourites).toEqual([card])
  })

  it.each(['not json', '{"id":1}', '[null, {"id":"1"}]'])('ignores broken data: %s', (value) => {
    localStorage.setItem(STORAGE_KEY, value)
    expect(useFavouritesStore().favourites).toEqual([])
  })

  it('follows changes made in another tab', () => {
    const store = useFavouritesStore()
    localStorage.setItem(STORAGE_KEY, JSON.stringify([card]))
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY }))

    expect(store.count).toBe(1)
  })
})
