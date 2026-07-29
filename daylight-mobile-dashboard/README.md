# Daylight · 个人工作台

一个移动优先、可安装到手机桌面的个人执行工作台。它把每天最重要的三件事、跨境电商进度、学习、健康、消费和晚间复盘放在同一个温柔的界面里。

## 本地启动

```bash
pnpm install
pnpm dev
```

构建生产版本：

```bash
pnpm build
pnpm preview
```

> 若本机没有 pnpm，也可以使用 npm：`npm install && npm run dev`。

## PWA 安装

部署到 HTTPS 域名后：

- iPhone：在 Safari 打开后点击分享按钮，选择“添加到主屏幕”。
- Android：在 Chrome 打开后点击菜单，选择“安装应用”。

应用包含 Web App Manifest 和 Service Worker；生产环境会自动注册离线缓存。所有使用数据保存在浏览器的 `localStorage`，不需要登录。

## 目录

```text
src/
├── components/  # 复用卡片、进度、导航、番茄钟、庆祝动画
├── pages/       # Dashboard、工作、学习、财务、复盘、统计
├── store/       # LocalStorage 状态层，可替换为 Supabase/Firebase 适配器
├── types/       # 领域数据类型
└── utils/       # 日期、格式化工具
public/
└── sw.js        # 简易离线缓存 Service Worker
```

## 数据迁移建议

`src/store/useDashboard.tsx` 是唯一读写 LocalStorage 的位置。未来接入 Supabase 或 Firebase 时，可以保持页面组件不变，只将该文件中的加载、保存逻辑替换成云端同步适配器。
