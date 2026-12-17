<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'link'
  to?: string
  type?: 'button' | 'submit' | 'reset'
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  to: undefined,
  type: 'button',
})
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :class="['btn', `btn--${variant}`]"
  >
    <slot />
  </NuxtLink>
  <button
    v-else
    :type="type"
    :class="['btn', `btn--${variant}`]"
  >
    <slot />
  </button>
</template>
