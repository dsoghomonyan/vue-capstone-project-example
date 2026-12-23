<script setup lang="ts">
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="text-center py-12" role="alert">
    <p class="mb-4">Could not load the data. Please try again in a moment.</p>
    <UButton size="lg" @click="emit('retry')">Try again</UButton>
  </div>
</template>
