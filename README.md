# Breeze Wiki

在本目录运行以下命令启动本地预览。

```powershell
npm.cmd ci
npm.cmd run dev
```

默认地址为 <http://localhost:5173/>。修改 `docs/` 下的 Markdown 后，预览会自动刷新。首页在 `docs/index.md`，菜单在 `docs/.vitepress/config.mts`，服务器地址和版本在 `docs/guide/getting-started.md`。

运行 `npm.cmd run build` 可以检查生产构建，产物在 `docs/.vitepress/dist/`。用 `npm.cmd run preview` 可以在本机预览构建产物。

## 发布到 GitHub Pages

1. 将本目录的内容作为独立 GitHub 仓库的根目录推送到 `main` 分支。
2. 在仓库的 **Settings → Pages → Build and deployment** 中，将 **Source** 设为 **GitHub Actions**。
3. 在 **Actions** 页面运行 **部署 Wiki 到 GitHub Pages**。此后推送到 `main` 会自动发布。

普通仓库的访问地址为 `https://用户名.github.io/仓库名/`。工作流会根据 Pages 配置设置站点路径，也支持根路径站点。

本地开发预览由本机发起 Minecraft Ping。GitHub Pages 可在仓库的 Actions 变量中设置 `BREEZE_PING_URL`，填写一个允许本站跨域访问的 HTTPS 测量接口。接口应返回 `{"latencyMs": 42}`，无法测量时返回 `{"latencyMs": null}`。未配置时，发布版卡片仍可显示服务器图标、在线状态和人数，探测延迟显示「未测得」。
