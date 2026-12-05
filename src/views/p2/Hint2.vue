<template>
  <div class="page">
    <div class="badge badge-wait">Hint 2</div>
    <h1>提示 · 缄默</h1>

    <div class="card">
      <div class="row"><span class="label">[阶段]</span><span class="val">缄默</span></div>
      <div class="row"><span class="label">[限定歌曲]</span><span class="val">II</span></div>
      <div class="row"><span class="label">[条件]</span><span class="val">score = 0</span></div>
      <hr class="sep">
      <div class="hint"><span class="lvl">[提示 Lv1]</span> 沉默本身就是证词。</div>
      <div class="hint"><span class="lvl">[提示 Lv2]</span> 完成局面，但不留下任何得分。</div>
      <div class="hint"><span class="lvl">[提示 Lv3]</span> score 字段上传的值必须恰好为 0。</div>
    </div>

    <div class="row" style="gap:.8rem">
      <router-link to="/p2/" class="btn">← 返回</router-link>
      <router-link to="/p2/hint/merge" class="btn">合并提示 →</router-link>
    </div>
  </div>
</template>

<style scoped>
.hint { margin: .8rem 0; }
.lvl { color: var(--accent2); margin-right: .5rem; font-size: .85rem; }
</style>
