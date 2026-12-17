<script setup lang="ts">
interface Props {
  to: string
  label: string
}

defineProps<Props>()
const emit = defineEmits<{ navigate: [] }>()
</script>

<template>
  <NuxtLink
    :to="to"
    class="navLink"
    active-class="on"
    exact-active-class="on"
    @click="emit('navigate')"
  >
    {{ label }}
  </NuxtLink>
</template>
