<script setup lang="ts">
defineProps<{ name: string; species: string }>()
const emit = defineEmits<{ 'update:name': [value: string]; 'update:species': [value: string] }>()

// USelect does not allow an empty string as a value
const ALL = 'all'
const items = [{ label: 'All species', value: ALL }, ...SPECIES.map((value) => ({ label: value, value }))]
</script>

<template>
  <form class="flex flex-col sm:flex-row gap-4 mb-6" role="search" @submit.prevent>
    <UFormField label="Species">
      <USelect
        :model-value="species || ALL"
        :items="items"
        class="w-full sm:w-64"
        @update:model-value="emit('update:species', $event === ALL ? '' : $event)"
      />
    </UFormField>
    <UFormField label="Name">
      <UInput
        :model-value="name"
        type="search"
        icon="i-lucide-search"
        placeholder="Search by name"
        autocomplete="off"
        class="w-full sm:w-80"
        @update:model-value="emit('update:name', String($event))"
      />
    </UFormField>
  </form>
</template>
