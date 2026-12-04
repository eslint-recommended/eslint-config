<template>
  <p>Hello, {{ name }}!</p>
</template>

<script setup>
const { name } = defineProps({
  name: {
    type: String,
    required: true
  }
})
</script>
