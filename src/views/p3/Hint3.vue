<template>
  <div class="page">
    <div class="badge badge-wait">Hint 3</div>
    <h1>提示 · 探索</h1>

    <div class="card">
      <div class="row"><span class="label">[阶段]</span><span class="val">探索</span></div>
      <div class="row"><span class="label">[限定歌曲]</span><span class="val">cryogenic</span></div>
      <div class="row"><span class="label">[条件]</span><span class="val">score &gt; 5,000,000</span></div>
      <hr class="sep">
      <div class="hint"><span class="lvl">[提示 Lv1]</span> 冻结的声音被重新听见。</div>
      <div class="hint"><span class="lvl">[提示 Lv2]</span> 你的探索需要足够深。</div>
      <div class="hint"><span class="lvl">[提示 Lv3]</span> 超过 500 万分，等待时间将随分数缩短。</div>
    </div>

    <router-link to="/p3/" class="btn">← 返回</router-link>
  </div>
</template>

<style scoped>
.hint { margin: .8rem 0; }
.lvl { color: var(--accent2); margin-right: .5rem; font-size: .85rem; }
</style>
