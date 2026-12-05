<template>
  <main class="page echo" :class="{ 'echo-success': status?.ready, 'echo-lost': endedWithoutEcho }">
    <h1>{{ endedWithoutEcho ? 'LOST' : status?.ready ? '回声已抵达' : '等待回声' }}</h1>
    <p v-if="!status?.ready && !endedWithoutEcho">声音仍在途中。</p>
    <p v-if="status?.ready && status.clue" class="clue">{{ status.clue }}</p>
    <div v-if="remaining !== null && !endedWithoutEcho && !status?.ready" class="countdown">{{ remaining }}</div>
    <a v-if="status?.ready && status.download_url" class="response-link" :href="status.download_url" rel="noopener noreferrer">回声</a>
    <router-link v-else-if="status?.ready && nextPath && !preview" class="response-link" :to="nextPath">继续</router-link>
    <router-link v-if="preview" class="response-link" to="/">返回</router-link>
  </main>
</template>

<script setup>
import { computed, ref, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useStageStatus } from '../composables/useStageStatus.js'

const route = useRoute()
const stage = route.meta.stage
const preview = ['success', 'failure'].includes(route.query.preview) ? route.query.preview : null
const now = ref(Date.now())
const tick = setInterval(() => { now.value = Date.now() }, 1000)
onUnmounted(() => clearInterval(tick))
const liveStatus = useStageStatus(stage, undefined, !preview)
const status = computed(() => preview ? {
  ready: preview === 'success',
  outcome: preview === 'failure' ? 'lost' : null,
} : liveStatus.value)
const nextPath = { p1: '/p2/', p2: '/p2/merge' }[stage]
const endedWithoutEcho = computed(() => status.value?.outcome === 'lost')
const remaining = computed(() => {
  if (!status.value?.reveal_at) return null
  const seconds = Math.max(0, Math.ceil((status.value.reveal_at - now.value) / 1000))
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
})
</script>

<style scoped>
.echo { background: #000; color: #ccc; }
.echo-success { animation: echo-alternate 4s steps(1, end) infinite; }
.echo-success p, .echo-success a { color: inherit; }
.clue { white-space: pre-wrap; overflow-wrap: anywhere; max-width: 640px; }
.echo-lost { background: #620009; color: #e8c4c4; animation: lost-flash 4s steps(1, end), blood 3s 4s both, tremble .35s 7s 8; }
.echo-lost h1 { letter-spacing: .18em; }
@keyframes echo-alternate { 0%, 100% { background: #000; color: #ddd; } 50% { background: #eee; color: #111; } }
@keyframes lost-flash { 0%, 50% { background: #000; color: #ddd; } 25%, 75% { background: #eee; color: #111; } }
@keyframes blood { from { background: #000; color: #ddd; } to { background: #620009; color: #e8c4c4; } }
@keyframes tremble { 0%, 100% { translate: 0; } 25% { translate: -2px 1px; } 75% { translate: 2px -1px; } }
@media (prefers-reduced-motion: reduce) { .echo-success, .echo-lost { animation: none; } }
</style>
