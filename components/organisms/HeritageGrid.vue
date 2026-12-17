<script setup lang="ts">
import type { HeritageSite } from '~/data/heritageSites'

interface Props {
  sites: HeritageSite[]
  actionLabel?: string
}

withDefaults(defineProps<Props>(), {
  actionLabel: 'Explore More',
})

const { openSiteStory } = useSiteModal()
</script>

<template>
  <div class="grid">
    <MoleculesHeritageCard
      v-for="site in sites"
      :key="site.id"
      :site="site"
      :action-label="actionLabel"
      @select="openSiteStory"
    />
  </div>
</template>
