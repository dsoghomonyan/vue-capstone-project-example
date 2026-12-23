import type { Ref } from 'vue'

/** Loads the list for the given query and reloads it whenever the query changes. */
export function useCharacterList(query: Ref<CharacterQuery>) {
  const store = useCharactersStore()
  const reload = () => store.load(query.value)

  watch(query, reload, { immediate: true })

  const { characters, totalPages, isLoading, hasError } = storeToRefs(store)
  return { characters, totalPages, isLoading, hasError, reload }
}
