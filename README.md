# xiaochen-site

个人品牌网站 — 第一阶段：欢迎页（纯静态）

- 网名：中登产品经理GotoAGI
- 域名：xzzcy.com
- 技术栈：Next.js 15（`output: 'export'`）+ TypeScript + Tailwind CSS 4 + Framer Motion 12
- 工程：pnpm workspace + Turborepo（一期仅 `apps/web`）

## 开发

```bash
pnpm install
pnpm dev          # 开发预览
pnpm build        # 构建，静态产物在 apps/web/out/
```

## 部署

`apps/web/out/` 为纯静态文件，Nginx 直接托管即可（详见方案文档第 6 节）。

## 待替换的 Mock 数据

- `apps/web/src/lib/platforms.ts` — 平台链接占位
- `apps/web/public/images/logo.png` — 头像占位
- `apps/web/public/images/qrcode-wechat.jpg` — 公众号二维码占位
