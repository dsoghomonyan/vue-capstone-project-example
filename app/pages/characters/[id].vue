<script setup lang="ts">
definePageMeta({
  validate: ({ params }) => /^\d+$/.test(String(params.id)),
})

const route = useRoute()
const { character, firstEpisode, status, reload } = useCharacterDetails(Number(route.params.id))
</script>

<template>
  <LoadingSpinner v-if="status === 'loading'" />
  <ErrorMessage v-else-if="status === 'error'" @retry="reload" />
  <p v-else-if="status === 'not-found'" class="text-center py-12">Character not found</p>
  <article
    v-else-if="character"
    class="flex flex-col-reverse sm:flex-row rounded-md border border-default shadow-sm overflow-hidden"
  >
    <div class="grow flex flex-col items-start gap-4 p-4">
      <div>
        <h1 class="text-4xl font-medium mb-2">{{ character.name }}</h1>
        <p>{{ character.species }} - {{ character.status }}</p>
      </div>
      <p>Last known location: {{ character.location.name }}</p>
      <p>First seen in: {{ firstEpisode }}</p>
      <FavouriteButton :character="character" />
    </div>
    <CharacterImage
      :src="character.image"
      :alt="character.name"
      class="w-full sm:w-64 aspect-square shrink-0"
    />
  </article>
</template>
