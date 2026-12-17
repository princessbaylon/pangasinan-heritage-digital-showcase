<script setup lang="ts">
interface Props {
  symbol: string
}

defineProps<Props>()
</script>

<template>
  <span aria-hidden="true">{{ symbol }}</span>
</template>
