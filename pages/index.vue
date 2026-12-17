<script setup lang="ts">
import { heritageSites } from '~/data/heritageSites'

useHead({
  title: 'Pangasinan Heritage Digital Showcase — Explore Iconic Destinations',
  meta: [
    {
      name: 'description',
      content:
        'Discover Pangasinan’s most iconic cultural and natural heritage destinations including Alaminos’ Hundred Islands, Bolinao Lighthouse, and Balungao Hot Spring.',
    },
  ],
})
</script>

<template>
  <div class="home">
    <OrganismsHeroSection />

    <OrganismsQuickFactsBar />

    <section class="sectionPad" aria-labelledby="featured-heading">
      <div class="sectionTitle">
        <p class="eyebrow">Our Heritage Sites</p>
        <h2 id="featured-heading">
          Explore Pangasinan’s <em>treasures.</em>
        </h2>
        <p class="sectionSubtitle">
          Three iconic destinations to begin your journey across the province.
        </p>
      </div>

      <OrganismsHeritageGrid :sites="heritageSites" action-label="Explore More" />
    </section>

    <OrganismsResponsibleTourismBanner />
  </div>
</template>
