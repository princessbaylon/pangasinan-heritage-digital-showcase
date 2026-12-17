<script setup lang="ts">
import { heritageSites } from '~/data/heritageSites'

useHead({
  title: 'Heritage Sites Directory — Pangasinan Heritage Digital Showcase',
  meta: [
    {
      name: 'description',
      content:
        'Browse and search Pangasinan’s featured heritage sites by name, municipality, or category. Explore stories of Hundred Islands, Bolinao Lighthouse, and Balungao Hot Spring.',
    },
  ],
})

const query = ref('')

const filteredSites = computed(() => {
  const term = query.value.trim().toLowerCase()
  if (!term) return heritageSites

  return heritageSites.filter((site) =>
    `${site.name} ${site.place} ${site.tag} ${site.desc}`
      .toLowerCase()
      .includes(term),
  )
})
</script>

<template>
  <section class="page" aria-labelledby="sites-heading">
    <div class="pageHead">
      <div>
        <p class="eyebrow">Heritage Directory</p>
        <h1 id="sites-heading">
          Explore the <em>places.</em>
        </h1>
        <p class="pageIntro">
          Browse the featured Pangasinan destinations and open any story card to
          view visitor highlights and travel guidance.
        </p>
      </div>

      <MoleculesSearchForm
        v-model="query"
        :result-count="filteredSites.length"
        :total-count="heritageSites.length"
      />
    </div>

    <h2 class="sr-only">Featured Pangasinan Heritage Destinations</h2>

    <OrganismsHeritageGrid
      v-if="filteredSites.length"
      :sites="filteredSites"
      action-label="View Story"
    />

    <p v-else class="empty" role="status">
      No heritage site matches “{{ query }}”. Try searching for “Alaminos”, “Bolinao”, or “Balungao”.
    </p>
  </section>
</template>
