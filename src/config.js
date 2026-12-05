// ARG 配置文件
// 将 PLACEHOLDER_X 替换为实际子域值后部署到对应域名

export const STAGE = {
  P1: {
    subdomain: 'PLACEHOLDER_A',           // xxx_a
    domain: 'arcaea.plus',
    fullHost: 'PLACEHOLDER_A.arcaea.plus',
    song: 'init',
    songDisplay: 'init',
  },
  P2: {
    subdomain: 'PLACEHOLDER_B',           // xxx_b
    domain: 'arcaea.plus.infalsus.app',
    fullHost: 'PLACEHOLDER_B.arcaea.plus.infalsus.app',
    song: 'II',
    songDisplay: 'II',
  },
  P3: {
    subdomain: 'PLACEHOLDER_C',           // xxx_c
    domain: 'infalsus.app',
    fullHost: 'PLACEHOLDER_C.infalsus.app',
    song: 'cryogenic',
    songDisplay: 'cryogenic',
  },
}

// 状态接口根据登录会话查询服务端成绩数据库，不接收网页成绩。
// GET /api/p1/status, /api/p2/status, /api/p3/status
export const API_BASE = import.meta.env.VITE_API_BASE || ''
