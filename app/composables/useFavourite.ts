import type { MaybeRefOrGetter } from 'vue'

export function useFavourite(character: MaybeRefOrGetter<CardData>) {
  const store = useFavouritesStore()

  const isFavourite = computed(() => store.isFavourite(toValue(character).id))
  const toggle = () => store.toggle(toValue(character))

  return { isFavourite, toggle }
}
