<template>
  <GlassBackground />
  <router-view :key="$route.fullPath" />
</template>

<script setup>
import GlassBackground from './components/GlassBackground.vue'
</script>
