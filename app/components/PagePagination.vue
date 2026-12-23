<script setup lang="ts">
defineProps<{ page: number; totalPages: number; disabled: boolean }>()
const emit = defineEmits<{ change: [page: number] }>()
</script>

<template>
  <nav class="flex justify-center items-center gap-4 mt-6" aria-label="Pagination">
    <UButton size="lg" :disabled="disabled || page <= 1" @click="emit('change', page - 1)">
      Previous
    </UButton>
    <span aria-live="polite">Page {{ page }} of {{ totalPages }}</span>
    <UButton size="lg" :disabled="disabled || page >= totalPages" @click="emit('change', page + 1)">
      Next
    </UButton>
  </nav>
</template>
