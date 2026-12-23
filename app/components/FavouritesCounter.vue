<script setup lang="ts">
const { count } = storeToRefs(useFavouritesStore())
</script>

<template>
  <div class="flex items-center gap-1.5 text-white">
    <UIcon name="i-lucide-heart" class="w-5 h-5" />
    <span class="sr-only">Favourite characters:</span>
    <span data-test="favourites-count">{{ count }}</span>
  </div>
</template>
