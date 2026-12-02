# Context

将当前 Astro 个人站改造成用户指定的 Astrofy 风格作品集，使用 `/Users/ba/Downloads/files (1)` 中的真实资料。重点是左侧个人导航、克制的浅色主题、首页介绍与核心数据、3 个正式项目、简历时间线和项目详情；不增加 Blog、Store、RSS，不展示 `_xiaodun-portal.md` 草稿，也不编造待补充内容。

## 实施方案

1. **建立 Astrofy 信息架构与配置**
   - 新增 `src/config.ts`，填写指定 `SITE_TITLE`、`SITE_DESCRIPTION` 及 3 个项目的卡片配置。
   - 重构 `src/content/site.json`，保留真实姓名、职位、简介、邮箱、微信、深圳、核心数字和两段经历；导航仅保留首页、项目、简历，不公开手机号。
   - 沿用现有 Astro 7、静态输出、自托管 Sora / Noto Sans SC；用原生 CSS 复刻 Astrofy 的浅色主题与组件，避免额外引入 Tailwind/DaisyUI 依赖。

2. **实现统一布局与导航**
   - 新增 `src/components/Sidebar.astro`，使用现有头像，展示姓名、职位、首页/项目/简历、邮箱、微信和所在地。
   - 重构 `src/layouts/Base.astro`：桌面固定侧栏 + 右侧内容，移动端顶栏 + 抽屉；保留 SEO、OG、sitemap 和可选分析脚本，移除 StoreCard 与旧动画入口。
   - 移动抽屉支持 `aria-current`、`aria-expanded`、Escape 关闭、焦点返回及背景滚动锁定，不拦截正常垂直滚动。

3. **填充首页、项目与简历**
   - 重写 `src/pages/index.astro`：严格使用资料中的标题、简介、3 项核心数字、查看项目/下载简历按钮，下方放 3 个项目入口。
   - 新增 `src/components/HorizontalCard.astro` 和 `src/pages/projects/index.astro`：生成 AI 小敦、小敦数据平台、小敦 APP 三张横向卡片，展示真实简介、badge、tags 和已有封面。
   - 新增 `src/components/TimeLine.astro` 和 `src/pages/cv.astro`：按原文生成两段工作经历及 `/resume.pdf` 下载按钮。
   - 调整 `src/pages/404.astro` 以复用新布局。

4. **接入项目详情**
   - 修改 `src/content.config.ts`：projects schema 使用 `title/description/pubDate/heroImage`，loader 只收录 3 个正式项目，排除门户草稿及不在本次资料中的旧项目路由。
   - 将资料中的 3 个项目 Markdown 内容同步到 `src/content/projects/`，不改动正文文案并保留 HTML 注释；把不存在的封面路径映射到现有 `/assets/project-*-cover.webp`，复用已有项目图片，不生成虚假案例内容。
   - 新增 `src/layouts/PostLayout.astro` 并调整 `src/pages/projects/[slug].astro`，以 Astrofy 式文章布局展示封面、日期、正文和项目导航。
   - 更新 `src/lib/site.ts` 的排序逻辑以匹配指定项目顺序。

5. **统一视觉与清理引用**
   - 重写 `src/styles/global.css` 为克制的浅色 Astrofy 风格：清晰中文排版、16px 卡片/按钮圆角、适度分隔线、可感知 hover/focus、合理阅读宽度。
   - 首页、项目、简历、详情和 404 均不再引用旧暗色 sections 与滚动特效；保留仍被使用的 public 头像、简历和作品资产，不做无关文件清理。

## 验证

- 运行 `npm run build`，确认静态构建无报错，并生成 `/`、`/projects`、3 个项目详情、`/cv`、`/404`。
- 启动本地预览，用浏览器检查桌面与移动端布局、抽屉键盘操作和滚动锁、项目卡片跳转、邮箱、微信展示及 PDF 下载。
- 确认小敦门户和旧视觉项目未出现在列表、详情路由或 sitemap；页面无 Blog/Store/RSS，无外部字体请求、图片 404 或控制台错误。
- `astro.config.mjs` 的正式域名仍需用户发布前提供，不在本次臆造。
