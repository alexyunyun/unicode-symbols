# Vercel 部署指南（SymbolKit）

本文档将指导你将本项目部署到 Vercel 并确保对外公开访问。

## 一、准备工作

- 需要一个 Git 仓库（GitHub/GitLab/Bitbucket 均可）。
- 注册并登录 [Vercel](https://vercel.com)。
- 本地需要 Node.js 18+（可选，用于开发与调试）。

## 二、项目结构与构建命令

- 框架：Next.js（app 目录）
- 构建命令：`vercel` 默认识别 Next.js，无需自定义；如需本地构建：`npm run build`
- 预览开发：`npm run dev`

## 三、部署完整流程

1. 推送代码到远程仓库（例如 GitHub）。
2. 打开 Vercel 控制台，点击 “Add New…” → “Project”。
3. 选择你的仓库，导入项目。
4. 框架自动识别为 Next.js，保持默认设置即可。
5. 环境变量：在 “Settings → Environment Variables” 中添加：
   - `NEXT_PUBLIC_SITE_URL`：例如 `https://symbolkit.vercel.app`（用于 canonical/OG 等）。
6. 点击 “Deploy” 开始首次部署。
7. 部署完成后，Vercel 会分配一个域名，如 `https://your-project.vercel.app`。

## 四、配置说明

- 环境变量：
  - 生产：在 `Production` 环境设置 `NEXT_PUBLIC_SITE_URL` 为正式域名。
  - 预览：可设置为预览域名，也可留空（代码会回退到本地地址）。
- 路由与静态资源：
  - `public/` 下的资源（如 `logo-symbol.svg`、`sitemap.xml`）自动可访问。
- SEO 元数据：
  - 通过 `src/app/layout.tsx` 中的 `metadata` 自动输出 `meta`、OG、Twitter 与 `canonical`；已设置 `applicationName: SymbolKit` 与 `alternates.languages`。
  - favicon：将图标放在 `public/`（例如 `public/icon.svg`）；若需兼容 Safari/iOS，请额外提供 `public/favicon.ico` 与 `public/apple-touch-icon.png` 并在 `metadata.icons` 中声明。

## 五、访问权限设置

默认 Vercel 部署为公开访问。如果你曾开启保护：

- 进入项目 “Settings → Security”。
- 确认未启用 “Password Protection” 或 “IP Restrictions”。
- 若启用，请关闭或配置允许的访问策略。

## 六、确保项目可被公开访问的步骤

1. 确认部署完成且域名生效（在 “Deployments” 可见绿色状态）。
2. 打开分配的域名，确认页面可正常访问。
3. 在 “Domains” 中添加自定义域名（可选）：
   - 点击 “Add” 绑定自定义域。
   - 按提示在域名 DNS 处添加 `CNAME` 到 `cname.vercel-dns.com`。
   - 回到 Vercel 验证域名，等待自动签发 SSL。
4. 设置 `NEXT_PUBLIC_SITE_URL` 为你的正式域名，重新部署（自动触发）。
5. 验证 `sitemap.xml` 可访问：`https://your-domain.com/sitemap.xml`。

## 七、故障排查

- 访问 404：确认构建成功且域名指向正确；检查 Next.js 路由是否存在。
- 环境变量未生效：在 “Settings → Environment Variables” 修改后需要重新部署或点击 `Redeploy`。
- 预览与生产不一致：检查不同环境的变量与缓存；可触发 “Redeploy”。

## 八、最佳实践

- 开启 “Automatic Static Optimization”（默认）以获取更好的性能与 SEO。
- 使用 `robots` 与 `sitemap.xml` 保持搜索引擎友好（已配置基础版本）。
- 定期更新 OG/Twitter 图像，提升社交分享效果。

完成以上步骤后，项目即可稳定对外公开访问，并具备基础的 SEO 能力。

> 追加说明：当你后期添加新功能或修改内容，推送到绑定分支（如 `main`）后，Vercel 会自动重新构建并部署。也可以在控制台手动点击 `Redeploy` 触发。静态资源（如 favicon）更新同样需要一次重新部署以刷新 CDN 缓存。