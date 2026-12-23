<script setup lang="ts">
defineProps<{ characters: CardData[] }>()
</script>

<template>
  <ul class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
    <li v-for="character in characters" :key="character.id">
      <CharacterCard :character="character" />
    </li>
  </ul>
</template>
