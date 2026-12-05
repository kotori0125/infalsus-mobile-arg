<template>
  <div class="page">
    <div class="badge badge-wait">Hint · merge</div>
    <h1>提示 · 合并证词</h1>

    <div class="card">
      <p>两份证词来自两个不同的世界。</p>
      <p class="muted">它们必须在同一位置、同时被听见。</p>
      <hr class="sep">
      <div class="hint"><span class="lvl">[提示 Lv1]</span> 两份证词的顺序由歌词暗示：先 a，后 b。</div>
      <div class="hint"><span class="lvl">[提示 Lv2]</span> 对齐两份证词，逐字节取差异。</div>
      <div class="hint"><span class="lvl">[提示 Lv3]</span> XOR 之后，从两端交替读取，重新编码。</div>
    </div>

    <router-link to="/p2/merge" class="btn btn-success">前往合并工具 →</router-link>
    <router-link to="/p2/" class="btn" style="margin-left:.8rem">← 返回</router-link>
  </div>
</template>

<style scoped>
.muted { color: var(--muted); }
.hint { margin: .8rem 0; }
.lvl { color: var(--accent2); margin-right: .5rem; font-size: .85rem; }
</style>
