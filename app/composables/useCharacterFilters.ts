const SEARCH_DELAY_MS = 300

function toText(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

/**
 * Filters and the current page live in the URL, so a filtered list can be
 * shared, survives a refresh, and works with the browser's Back button.
 */
export function useCharacterFilters() {
  const route = useRoute()
  const router = useRouter()

  const query = computed<CharacterQuery>(() => {
    const page = Number(toText(route.query.page))
    return {
      page: Number.isInteger(page) && page > 0 ? page : 1,
      name: toText(route.query.name),
      species: toText(route.query.species),
    }
  })

  const name = ref(query.value.name)
  const species = ref(query.value.species)
  let timer: ReturnType<typeof setTimeout> | undefined

  function buildLocation(page: number) {
    return {
      path: '/',
      query: {
        name: name.value.trim() || undefined,
        species: species.value || undefined,
        page: page > 1 ? page : undefined,
      },
    }
  }

  /** Changing a filter always starts again from the first page. */
  function applyFilters() {
    clearTimeout(timer)
    router.replace(buildLocation(1))
  }

  function setName(value: string) {
    name.value = value
    clearTimeout(timer)
    timer = setTimeout(applyFilters, SEARCH_DELAY_MS)
  }

  function setSpecies(value: string) {
    species.value = value
    applyFilters()
  }

  async function goToPage(page: number) {
    clearTimeout(timer)
    await router.push(buildLocation(page))
    window.scrollTo({ top: 0 })
  }

  // Follow the URL when it changes from outside, e.g. Back or the header link.
  watch(
    () => [query.value.name, query.value.species] as const,
    ([newName, newSpecies]) => {
      if (newName !== name.value.trim()) name.value = newName
      species.value = newSpecies
    },
  )

  // Do not let a pending search navigate back here after leaving the page.
  onScopeDispose(() => clearTimeout(timer))

  return { query, name, species, setName, setSpecies, goToPage }
}
