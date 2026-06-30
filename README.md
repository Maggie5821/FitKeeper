# 表管我 FitKeeper

一个移动端优先的体重、BMI、饮食与热量管理 MVP。工程使用 React、TypeScript、Vite、TailwindCSS、TanStack Query、Zustand、Axios、Vitest 与 React Testing Library。

## 本地运行

```bash
npm install
npm run dev
```

## 工程目标

- 严格 TypeScript，禁止 `any`
- API 层通过 `VITE_API_MODE` 在 Mock 与真实后端之间切换
- 服务端状态使用 TanStack Query，客户端状态使用 Zustand
- 最近 7 天核心数据离线缓存到 LocalStorage
- i18n、深色模式、PWA、埋点、RBAC 均保留入口

## 常用命令

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```
