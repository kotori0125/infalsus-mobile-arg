<template>
  <main class="page">
    <h1>Breakthrough</h1>
    <nav class="entries" aria-label="解密入口">
      <router-link to="/p1/">Faraway Memories</router-link>
      <router-link to="/p2/">缄默</router-link>
      <router-link to="/p3/">探索</router-link>
    </nav>
    <nav class="echo-entries" aria-label="回声页面入口">
      <div v-for="stage in [1, 2, 3]" :key="stage" class="echo-group">
        <router-link :to="`/p${stage}/echo`">回声 {{ stage }}</router-link>
        <router-link :to="`/p${stage}/echo?preview=success`">成功预览</router-link>
        <router-link :to="`/p${stage}/echo?preview=failure`">失败预览</router-link>
      </div>
    </nav>
  </main>
</template>

<style scoped>
.entries { display: flex; flex-direction: column; align-items: center; gap: 28px; margin-top: 44px; }
.entries a { font-size: 16px; line-height: 1.6; }
.echo-entries { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; margin-top: 42px; font-size: 13px; }
.echo-group { display: flex; flex-direction: column; align-items: center; gap: 16px; }
</style>
