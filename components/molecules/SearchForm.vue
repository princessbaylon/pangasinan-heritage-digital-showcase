<script setup lang="ts">
interface Props {
  modelValue: string
  resultCount: number
  totalCount: number
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

function clear() {
  emit('update:modelValue', '')
}
</script>

<template>
  <div class="searchWrap" role="search">
    <label for="heritage-search" class="sr-only">
      Search Pangasinan heritage sites by name, town, or category
    </label>
    <div class="search">
      <AtomsBaseIcon symbol="⌕" />
      <input
        id="heritage-search"
        type="search"
        :value="modelValue"
        placeholder="Search a site or town..."
        autocomplete="off"
        @input="onInput"
      >
      <button
        v-if="modelValue"
        type="button"
        class="searchClear"
        aria-label="Clear search query"
        @click="clear"
      >
        ×
      </button>
    </div>
    <p class="searchMeta" aria-live="polite">
      Showing {{ resultCount }} of {{ totalCount }} heritage destinations
    </p>
  </div>
</template>
