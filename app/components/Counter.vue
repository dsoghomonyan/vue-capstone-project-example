<template>
  <div class="flex items-center gap-1 text-white">
    <UIcon name="i-heroicons-heart" class="w-5 h-5" />
    <span class="text-sm">{{ count }}</span>
  </div>
</template>

<script setup lang="ts">
  const count = useState('counter', () => 0)
</script>
