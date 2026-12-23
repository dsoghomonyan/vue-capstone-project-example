<script setup lang="ts">
const props = defineProps<{ character: CardData }>()

const { isFavourite, toggle } = useFavourite(() => props.character)
</script>

<template>
  <UButton size="lg" @click="toggle">
    {{ isFavourite ? 'Remove from Favourites' : 'Add to Favourites' }}
    <span class="sr-only">: {{ character.name }}</span>
  </UButton>
</template>
