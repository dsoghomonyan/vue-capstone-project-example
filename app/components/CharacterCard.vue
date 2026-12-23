<script setup lang="ts">
defineProps<{ character: CardData }>()
</script>

<template>
  <article class="h-full flex flex-col rounded-md border border-default overflow-hidden">
    <!-- The name below is the link for keyboard and screen reader users -->
    <NuxtLink :to="`/characters/${character.id}`" tabindex="-1" aria-hidden="true">
      <CharacterImage :src="character.image" alt="" class="w-full h-45 object-top" loading="lazy" />
    </NuxtLink>
    <div class="grow flex flex-col items-start p-4">
      <h2 class="text-xl font-medium mb-2">
        <NuxtLink :to="`/characters/${character.id}`">{{ character.name }}</NuxtLink>
      </h2>
      <p class="mb-4">{{ character.species }} - {{ character.status }}</p>
      <FavouriteButton :character="character" class="mt-auto" />
    </div>
  </article>
</template>
