<template>
  <main class="page">
    <h1>交汇</h1>
    <form @submit.prevent="merge">
      <input v-model="a" aria-label="片段一" autocomplete="off" @input="reset" />
      <input v-model="b" aria-label="片段二" autocomplete="off" @input="reset" />
      <button :disabled="!a.trim() || !b.trim()">合并</button>
    </form>
    <p v-if="error">片段没有回应。</p>
    <p v-if="c">{{ c }}</p>
    <router-link v-if="c" class="response-link" to="/p3/">继续</router-link>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { mergeAB, validateC } from '../../api/arg.js'
const a = ref(''), b = ref(''), c = ref(''), error = ref(false)
function reset() { c.value = ''; error.value = false }
function merge() {
  reset()
  const value = mergeAB(a.value.trim(), b.value.trim())
  if (validateC(value)) c.value = value
  else error.value = true
}
</script>
