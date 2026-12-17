<script setup lang="ts">
interface Props {
  variant?: 'hero' | 'card'
}

withDefaults(defineProps<Props>(), {
  variant: 'card',
})
</script>

<template>
  <span :class="['badge', `badge--${variant}`]">
    <slot />
  </span>
</template>
