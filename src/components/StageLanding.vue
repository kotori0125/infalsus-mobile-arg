<template>
  <main class="page">
    <h1>{{ title }}</h1>
    <p>{{ subtitle }}</p>
  </main>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useStageStatus } from '../composables/useStageStatus.js'
const props = defineProps({ stage: String, title: String, subtitle: String })
const router = useRouter()
useStageStatus(props.stage, status => {
  if (status.record_received) router.replace(`/${props.stage}/echo`)
})
</script>
