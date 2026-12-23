<script setup lang="ts">
const { query, name, species, setName, setSpecies, goToPage } = useCharacterFilters()
const { characters, totalPages, isLoading, hasError, reload } = useCharacterList(query)
</script>

<template>
  <div>
    <h1 class="sr-only">Characters</h1>

    <CharacterFilters
      :name="name"
      :species="species"
      @update:name="setName"
      @update:species="setSpecies"
    />

    <ErrorMessage v-if="hasError" @retry="reload" />
    <LoadingSpinner v-else-if="isLoading && !characters.length" />
    <p v-else-if="!characters.length" class="text-center py-12">No characters found</p>
    <template v-else>
      <!-- Keep the old cards visible while the next ones load, to avoid flicker -->
      <CharacterGrid
        :characters="characters"
        :class="{ 'opacity-50': isLoading }"
        :aria-busy="isLoading"
      />
      <PagePagination
        :page="query.page"
        :total-pages="totalPages"
        :disabled="isLoading"
        @change="goToPage"
      />
    </template>
  </div>
</template>
