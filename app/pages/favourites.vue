<script setup lang="ts">
const { favourites } = storeToRefs(useFavouritesStore())
</script>

<template>
  <div>
    <h1 class="sr-only">Favourites</h1>
    <CharacterGrid v-if="favourites.length" :characters="favourites" />
    <p v-else class="text-center py-12">no cards</p>
  </div>
</template>
