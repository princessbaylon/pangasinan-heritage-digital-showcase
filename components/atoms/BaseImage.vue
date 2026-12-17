<script setup lang="ts">
interface Props {
  src: string
  alt: string
  width?: number
  height?: number
  priority?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  width: 800,
  height: 360,
  priority: false,
})

const config = useRuntimeConfig()

const resolvedSrc = computed(() => {
  const base = config.app.baseURL.endsWith('/')
    ? config.app.baseURL
    : `${config.app.baseURL}/`
  const clean = props.src.replace(/^\/+/, '')
  return `${base}${clean}`
})
</script>

<template>
  <img
    :src="resolvedSrc"
    :alt="alt"
    :width="width"
    :height="height"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : 'auto'"
    decoding="async"
  >
</template>
