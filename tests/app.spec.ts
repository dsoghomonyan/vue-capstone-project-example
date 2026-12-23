import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises, type VueWrapper } from '@vue/test-utils'
import type { Pinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '~/app.vue'
import { listResponse, makeCharacter, mockFetch } from './helpers'

const rick = makeCharacter()
const morty = makeCharacter({ id: 2, name: 'Morty Smith' })

function api({ pathname }: URL) {
  if (pathname === '/api/episode/1') return Response.json({ id: 1, name: 'Pilot' })
  if (pathname === '/api/character/1') return Response.json(rick)
  if (pathname === '/api/character/') return listResponse([rick, morty], 3)
  return new Response('{}', { status: 404 })
}

let wrapper: VueWrapper
let fetch: ReturnType<typeof mockFetch>

async function settle() {
  await flushPromises()
  await new Promise((resolve) => setTimeout(resolve, 50))
}

async function openApp(route: string) {
  wrapper = await mountSuspended(App, { route })
  await settle()
}

const findButton = (text: string) =>
  wrapper.findAll('button').find((button) => button.text().startsWith(text))!
const lastSearch = () => new URL(fetch.mock.calls.at(-1)![0]).search
const currentRoute = () => useRouter().currentRoute.value

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    fetch = mockFetch(api)
  })

  afterEach(() => {
    wrapper.unmount()
    // The Nuxt app is shared by all tests in this file, so start each one with fresh stores.
    useCharactersStore().$dispose()
    useFavouritesStore().$dispose()
    ;(useNuxtApp().$pinia as Pinia).state.value = {}
    vi.unstubAllGlobals()
  })

  it('shows the cards and moves between pages', async () => {
    await openApp('/')

    expect(wrapper.findAll('article')).toHaveLength(2)
    expect(wrapper.text()).toContain('Human - Alive')
    expect(wrapper.text()).toContain('Page 1 of 3')
    expect(findButton('Previous').attributes('disabled')).toBeDefined()

    await findButton('Next').trigger('click')
    await settle()

    expect(wrapper.text()).toContain('Page 2 of 3')
    expect(lastSearch()).toBe('?page=2')
  })

  it('goes back to page 1 when a filter changes', async () => {
    await openApp('/?page=3')

    wrapper.findComponent({ name: 'CharacterFilters' }).vm.$emit('update:species', 'Human')
    await settle()

    expect(currentRoute().query).toEqual({ species: 'Human' })
    expect(lastSearch()).toBe('?page=1&species=Human')
  })

  it('searches by name once typing stops', async () => {
    await openApp('/')
    fetch.mockClear()

    await wrapper.find('input[type=search]').setValue('mor')
    await wrapper.find('input[type=search]').setValue('morty')
    expect(fetch).not.toHaveBeenCalled()

    await vi.waitFor(() => expect(fetch).toHaveBeenCalled())
    await settle()

    expect(fetch).toHaveBeenCalledTimes(1)
    expect(lastSearch()).toBe('?page=1&name=morty')
  })

  it('does nothing more on the list after leaving during a pending search', async () => {
    await openApp('/?name=rick')
    fetch.mockClear()

    await wrapper.find('input[type=search]').setValue('morty')
    await useRouter().push('/favourites')
    await new Promise((resolve) => setTimeout(resolve, 400))

    expect(currentRoute().path).toBe('/favourites')
    expect(fetch).not.toHaveBeenCalled()
  })

  it('shows the character details with the first episode name', async () => {
    await openApp('/characters/1')

    expect(wrapper.find('h1').text()).toBe('Rick Sanchez')
    expect(wrapper.text()).toContain('Last known location: Citadel of Ricks')
    expect(wrapper.text()).toContain('First seen in: Pilot')
  })

  it('tells when the character does not exist', async () => {
    await openApp('/characters/999')
    expect(wrapper.text()).toContain('Character not found')
  })

  it('adds and removes favourites', async () => {
    await openApp('/')
    const count = () => wrapper.find('[data-test="favourites-count"]').text()

    await findButton('Add to Favourites').trigger('click')
    expect(count()).toBe('1')

    await useRouter().push('/favourites')
    await settle()
    expect(wrapper.findAll('article')).toHaveLength(1)

    await findButton('Remove from Favourites').trigger('click')
    expect(count()).toBe('0')
    expect(wrapper.find('main').text()).toContain('no cards')
  })
})
