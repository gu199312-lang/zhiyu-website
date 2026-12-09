# 智禹企业管理咨询有限公司（ZHIYU）官方网站

基于 **Astro 5 + Tailwind CSS v4 + TypeScript** 构建的纯静态企业官网，视觉体系与智禹 18 页 **W2 纯白暖沙 × 柔苔橄榄渐变（VI v5.0）** 公司介绍 PPT 保持统一。

## 本地运行与打包

```powershell
# 1. 安装依赖（Windows PowerShell 如遇脚本策略限制请用 npm.cmd）
npm.cmd install

# 2. 本地开发预览（默认 http://127.0.0.1:4321）
npm.cmd run dev

# 3. 生产构建纯静态文件至 ./dist
npm.cmd run build

# 4. 本地预览生产产物
npm.cmd run preview
```

## 内容维护入口

- **公司信息、KPI 与官方联系配置**：`src/data/site.ts`（`SITE.contact` 当前默认留空，正式上线前填入统一商务邮箱、电话、办公地址与备案号即可全站生效）
- **七大技术专项、生命周期矩阵、WELL 五维参数与 LCA 数据**：`src/data/services.ts`
- **21+ 跨业态项目案例与旗舰案例详情**：`src/data/projects.ts`
- **优化图片资产**：`public/images/`

## GitHub Pages / 静态服务器部署

- **自有服务器 / 阿里云 OSS / Nginx**：执行 `npm.cmd run build` 后，直接上传 `dist/` 目录内全部静态文件即可。
- **GitHub Pages**：将本目录推入独立 GitHub 仓库的 `main` 分支，在仓库 `Settings → Pages` 中将 Source 设为 `GitHub Actions`；若挂在子路径 `https://<org>.github.io/<repo>/`，在仓库 Variables 中新增 `BASE_PATH=/<repo>/` 即可自动构建发布。
