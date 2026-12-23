import type { Character } from 'rickmortyapi'

/** The data a card needs. This is also exactly what is saved to Local Storage. */
export type CardData = Pick<Character, 'id' | 'name' | 'species' | 'status' | 'image'>

export interface CharacterQuery {
  page: number
  name: string
  species: string
}
