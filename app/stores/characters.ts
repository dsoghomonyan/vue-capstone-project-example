import type { Character } from 'rickmortyapi'

export const useCharactersStore = defineStore('characters', () => {
  const characters = ref<Character[]>([])
  const totalPages = ref(0)
  const isLoading = ref(false)
  const hasError = ref(false)

  let loadedKey = ''
  let controller: AbortController | undefined

  async function load(query: CharacterQuery) {
    // Only the latest request may update the state.
    controller?.abort()
    hasError.value = false

    // Coming back from the detail page: the list is already here.
    const key = JSON.stringify([query.page, query.name, query.species])
    if (key === loadedKey) {
      isLoading.value = false
      return
    }

    const { signal } = (controller = new AbortController())
    isLoading.value = true

    try {
      const { results, pages } = await fetchCharacters(query, signal)
      if (signal.aborted) return
      characters.value = results
      totalPages.value = pages
      loadedKey = key
    } catch {
      if (signal.aborted) return
      hasError.value = true
    }
    isLoading.value = false
  }

  return { characters, totalPages, isLoading, hasError, load }
})
