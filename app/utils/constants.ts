/** The API has no endpoint that lists species, so these are the values found in its data. */
export const SPECIES = [
  'Alien',
  'Animal',
  'Cronenberg',
  'Disease',
  'Human',
  'Humanoid',
  'Mythological Creature',
  'Poopybutthole',
  'Robot',
  'unknown',
]

/**
 * Waiting time before each retry of a failed request or image.
 * The API blocks for about 10 seconds once its request limit is reached, so together
 * the delays have to be longer than that.
 */
export const RETRY_DELAYS_MS = [1000, 4000, 8000]
