<script setup lang="ts">
const route = useRoute()

const links = computed(() => [
  // The detail page belongs to the Characters section
  { label: 'Characters', to: '/', active: route.path === '/' || route.path.startsWith('/characters') },
  { label: 'Favourites', to: '/favourites', active: route.path === '/favourites' },
])
</script>

<template>
  <nav aria-label="Main">
    <ul class="flex space-x-4">
      <li v-for="link in links" :key="link.to">
        <NuxtLink
          :to="link.to"
          class="hover:text-white"
          :class="link.active ? 'text-white' : 'text-white/60'"
        >
          {{ link.label }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
