export const STORAGE_KEY = 'rick-and-morty:favourites'

function isCard(value: unknown): value is CardData {
  if (typeof value !== 'object' || value === null) return false
  const card = value as Record<string, unknown>
  return (
    typeof card.id === 'number' &&
    ['name', 'species', 'status', 'image'].every((key) => typeof card[key] === 'string')
  )
}

/** Local Storage can be edited by hand or unavailable, so never trust its content. */
function readFromStorage(): CardData[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter(isCard) : []
  } catch {
    return []
  }
}

export const useFavouritesStore = defineStore('favourites', () => {
  const favourites = ref<CardData[]>(readFromStorage())
  const count = computed(() => favourites.value.length)

  function save(cards: CardData[]) {
    favourites.value = cards
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cards))
    } catch (error) {
      console.warn('Could not save favourites to Local Storage', error)
    }
  }

  function isFavourite(id: number) {
    return favourites.value.some((card) => card.id === id)
  }

  function toggle({ id, name, species, status, image }: CardData) {
    save(
      isFavourite(id)
        ? favourites.value.filter((card) => card.id !== id)
        : [...favourites.value, { id, name, species, status, image }],
    )
  }

  // Keep other open tabs in sync, so they do not overwrite each other's changes.
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY || event.key === null) favourites.value = readFromStorage()
  })

  return { favourites, count, isFavourite, toggle }
})
