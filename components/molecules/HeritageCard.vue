<script setup lang="ts">
import type { HeritageSite } from '~/data/heritageSites'

interface Props {
  site: HeritageSite
  actionLabel?: string
}

withDefaults(defineProps<Props>(), {
  actionLabel: 'Explore More',
})

const emit = defineEmits<{
  select: [site: HeritageSite]
}>()
</script>

<template>
  <article class="card">
    <div class="photo">
      <AtomsBaseImage
        :src="site.img"
        :alt="site.alt"
        :width="site.width"
        :height="site.height"
      />
      <div class="photoBadge">
        <AtomsBaseBadge variant="card">
          {{ site.tag }}
        </AtomsBaseBadge>
      </div>
    </div>

    <div class="cardBody">
      <p class="place">
        <AtomsBaseIcon symbol="⌖" />
        <span>{{ site.place }}</span>
      </p>

      <h3>{{ site.name }}</h3>

      <p class="cardDesc">
        {{ site.desc }}
      </p>

      <AtomsBaseButton
        variant="link"
        :aria-label="`${actionLabel} about ${site.name}`"
        @click="emit('select', site)"
      >
        <span>{{ actionLabel }}</span>
        <AtomsBaseIcon symbol="→" />
      </AtomsBaseButton>
    </div>
  </article>
</template>
