<template>
  <div class="page">
    <div class="badge badge-wait">Hint 1</div>
    <h1>提示 · 遥远的回忆</h1>

    <div class="card">
      <div class="row"><span class="label">[阶段]</span><span class="val">遥远的回忆</span></div>
      <div class="row"><span class="label">[限定歌曲]</span><span class="val">init</span></div>
      <div class="row"><span class="label">[条件]</span><span class="val">far &gt; 0 · lost &gt; 0 · pure = 0</span></div>
      <hr class="sep">
      <div class="hint"><span class="lvl">[提示 Lv1]</span> 记忆不需要完整。</div>
      <div class="hint"><span class="lvl">[提示 Lv2]</span> 不要留下 P。</div>
      <div class="hint"><span class="lvl">[提示 Lv3]</span> 需要 Far，也需要 Lost。</div>
    </div>

    <router-link to="/p1/" class="btn">← 返回</router-link>
  </div>
</template>

<style scoped>
.hint { margin: .8rem 0; }
.lvl { color: var(--accent2); margin-right: .5rem; font-size: .85rem; }
</style>
