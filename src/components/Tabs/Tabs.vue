<template>
  <div class="tabs">
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue?: string
}>()
</script>