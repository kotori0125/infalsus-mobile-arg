import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Memory from '../views/p1/Index.vue'

const routes = [
  { path: '/', component: Home },
  // P1 xxx_a.arcaea.plus
  { path: '/p1/', component: Memory },
  { path: '/p1/echo', component: () => import('../views/Echo.vue'), meta: { stage: 'p1' } },
  { path: '/p1/request/:ts/:uid/:far', component: () => import('../views/p1/Request.vue') },
  { path: '/p1/lost/1', component: () => import('../views/p1/Lost1.vue') },
  // P2 xxx_b.arcaea.plus.infalsus.app
  { path: '/p2/', component: () => import('../views/p2/Index.vue') },
  { path: '/p2/echo', component: () => import('../views/Echo.vue'), meta: { stage: 'p2' } },
  { path: '/p2/:ts/:uid/:result', component: () => import('../views/p2/Result.vue') },
  { path: '/p2/merge', component: () => import('../views/p2/Merge.vue') },
  { path: '/p2/lost/1', component: () => import('../views/p1/Lost1.vue') },
  // P3 xxx_c.infalsus.app
  { path: '/p3/', component: () => import('../views/p3/Index.vue') },
  { path: '/p3/echo', component: () => import('../views/Echo.vue'), meta: { stage: 'p3' } },
  { path: '/p3/esnopesr/:ts/:uid/:score', component: () => import('../views/p3/Echo.vue'), meta: { stage: 'p3' } },
  { path: '/p3/lost/2', component: () => import('../views/p3/Lost2.vue') },
  // 未知路由 → 重定向至 arcaea.plus (模拟"未知路由统一处理")
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
})
