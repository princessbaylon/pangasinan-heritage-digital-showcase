<script setup lang="ts">
const { selectedSite, closeSiteStory } = useSiteModal()
const closeBtnRef = ref<HTMLButtonElement | null>(null)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && selectedSite.value) {
    closeSiteStory()
  }
}

watch(selectedSite, async (site) => {
  if (import.meta.client) {
    if (site) {
      document.body.style.overflow = 'hidden'
      await nextTick()
      closeBtnRef.value?.focus()
    } else {
      document.body.style.overflow = ''
    }
  }
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (import.meta.client) {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <div
    v-if="selectedSite"
    class="modalBackdrop"
    role="dialog"
    aria-modal="true"
    aria-labelledby="story-modal-title"
    @click.self="closeSiteStory"
  >
    <article class="modal">
      <button
        ref="closeBtnRef"
        type="button"
        class="modalClose"
        aria-label="Close heritage story dialog"
        @click="closeSiteStory"
      >
        ×
      </button>

      <AtomsBaseImage
        :src="selectedSite.img"
        :alt="selectedSite.alt"
        :width="selectedSite.width"
        :height="selectedSite.height"
        priority
      />

      <div class="modalBody">
        <p class="eyebrow">{{ selectedSite.tag }}</p>

        <h2 id="story-modal-title">{{ selectedSite.name }}</h2>

        <p class="place">
          <AtomsBaseIcon symbol="⌖" />
          <span>{{ selectedSite.place }}</span>
        </p>

        <p class="modalStory">
          {{ selectedSite.story }}
        </p>

        <div class="modalMeta">
          <strong>Best time to visit: {{ selectedSite.bestTime }}</strong>
          <ul>
            <li v-for="item in selectedSite.highlights" :key="item">
              {{ item }}
            </li>
          </ul>
        </div>

        <AtomsBaseButton variant="primary" @click="closeSiteStory">
          Nice, got it!
        </AtomsBaseButton>
      </div>
    </article>
  </div>
</template>
