<template>
  <span class="typer" :class="{ done: finished }">{{ display }}<span v-if="!finished" class="cursor">▌</span></span>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  text: { type: String, required: true },
  speed: { type: Number, default: 45 }, // ms per char
  startDelay: { type: Number, default: 200 },
})

const display = ref('')
const finished = ref(false)
let timer = null

onMounted(() => {
  setTimeout(() => {
    let i = 0
    timer = setInterval(() => {
      display.value = props.text.slice(0, ++i)
      if (i >= props.text.length) {
        clearInterval(timer)
        finished.value = true
      }
    }, props.speed)
  }, props.startDelay)
})

onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.typer { white-space: pre-wrap; }
.cursor {
  animation: blink 1s steps(1) infinite;
  color: var(--accent);
  margin-left: 1px;
}
@keyframes blink { 50% { opacity: 0; } }
</style>
