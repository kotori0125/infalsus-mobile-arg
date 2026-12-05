# In Falsus Mobile ARG — Breakthrough

极简 ARG 玩家页，包含三个阶段、解密入口与回声状态页。站点基于 Vue 3、Vue Router 和 Vite。

## 开发

```powershell
npm install
npm run dev
```

## 构建

```powershell
npm run build
npm run preview
```

部署前端前需提供相应 ARG 状态服务，具体响应格式及曲目成绩接收、判定和等待规则见 [ARG_API.md](ARG_API.md)。本仓库不包含 ArcaeaPlus 或 In Falsus 成绩数据库连接。

P1 背景中的隐藏图像线索为无损 PNG。可用 `node scripts/generate-memory.mjs` 重新生成。
