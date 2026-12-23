<script setup lang="ts">
const props = defineProps<{ src: string; alt: string }>()

const { attempt, retry } = useImageRetry(() => props.src)
</script>

<template>
  <!-- The grey background is shown while the image loads -->
  <img :key="attempt" :src="src" :alt="alt" class="bg-slate-400 object-cover" @error="retry">
</template>
