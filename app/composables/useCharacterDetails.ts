import type { Character } from 'rickmortyapi'

type Status = 'loading' | 'ready' | 'not-found' | 'error'

/** Loads a character together with the name of the episode it first appeared in. */
export function useCharacterDetails(id: number) {
  const character = ref<Character>()
  const firstEpisode = ref('')
  const status = ref<Status>('loading')

  // Leaving the page cancels the requests.
  const controller = new AbortController()
  const { signal } = controller

  async function load() {
    status.value = 'loading'
    try {
      const data = await fetchCharacter(id, signal)
      const [episodeUrl] = data.episode
      const episode = episodeUrl ? await fetchEpisode(episodeUrl, signal) : undefined
      firstEpisode.value = episode?.name ?? 'unknown'
      character.value = data
      status.value = 'ready'
    } catch (error) {
      status.value = isNotFound(error) ? 'not-found' : 'error'
    }
  }

  load()
  onScopeDispose(() => controller.abort())

  return { character, firstEpisode, status, reload: load }
}
