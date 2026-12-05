<template>
  <div class="background" :class="{ memory: isMemory }" :style="isMemory ? { backgroundImage: `url(${memoryImage})` } : undefined" aria-hidden="true"></div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import memoryImage from '../assets/memory.png'
const route = useRoute()
const isMemory = computed(() => route.path.startsWith('/p1'))
</script>

<style scoped>
.background { position: fixed; inset: 0; background: #101214; pointer-events: none; }
.background.memory { background-color: #080a0c; background-position: center; background-size: cover; background-repeat: no-repeat; }
</style>
