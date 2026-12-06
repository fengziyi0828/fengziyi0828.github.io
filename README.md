# 冯子溢 · 用户运营作品集

个人作品集单页，黑红配色，GSAP + ScrollTrigger 驱动的开场遮罩、逐字进场与滚动编排。构建产物是**一个自包含的 HTML 文件**，放到任何静态托管都能跑。

![预览](docs/preview.jpg)

## 技术栈

- React 18 + Vite 5
- GSAP 3 + ScrollTrigger（开场动画、滚动 stagger、图片 clip reveal、视差）
- `vite-plugin-singlefile`：把 JS / CSS / 图片全部内联进 `dist/index.html`，整站就一个文件

## 本地跑

```bash
npm install     # 或 npm ci
npm run dev     # http://localhost:5173
npm run build   # 产物 dist/index.html
npm run preview # 预览构建结果
```

Node 18+（推荐 20 / 22）。

## 内容改哪里

| 想改什么 | 位置 |
| --- | --- |
| 姓名、学校、专业、手机、邮箱、微信 | `src/data.js` 的 `PROFILE` |
| 实习经历（传音 / 茂金 / 电信） | `src/data.js` 的 `INTERNSHIPS` |
| 项目经历（寄语视频 / 抖音账号） | `src/data.js` 的 `PROJECTS` |
| 运营四板块文案 | `src/data.js` 的 `OPS` |
| 优势五张卡、工具卡 | `src/data.js` 的 `STRENGTHS`、`TOOL_CARD` |
| 首屏自我介绍三段 | `src/components/Hero.jsx` |
| 顶栏姓名 | `src/components/TopNav.jsx` |
| 结尾联系区 | `src/components/Contact.jsx` |
| 配色、字号、光标样式 | `src/styles.css`，`:root` 里是配色变量 |
| 网页标题 / 分享卡片文案 | `index.html` 的 `<title>`、`description`、`og:` |
| 动效节奏与缓动 | `src/motion.js` |

几个注意点：

- 指标数字在正文和 `metrics` 里各有一份，改一处记得同步另一处。
- 时间格式 `2026.08 — 2026.11`，用长破折号保持对齐。
- 四张运营配图在 `src/assets/`，替换同名文件即可；换文件名要同步 `src/components/OpsRail.jsx` 顶部的 `import`。
- 删掉一段经历：整块删 `INTERNSHIPS` 里那一项，序号会自动重排。
- 不想要自定义光标：删掉 `src/App.jsx` 里的 `<Cursor />`。
- 尊重系统「减少动态效果」：`prefers-reduced-motion` 下动画会自动关闭。

## 部署

### 方式一：GitHub Pages（推荐，push 即发布）

仓库里已经放好 `.github/workflows/deploy.yml`。

1. 新建仓库，把本目录推上去（`main` 分支）。
2. 仓库 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**。
3. 推一次代码，Actions 自动构建并发布，地址形如 `https://<用户名>.github.io/<仓库名>/`。

因为产物是单文件、资源全部内联，项目页放在子路径下也能正常显示，不需要配 `base`。

### 方式二：Cloudflare Pages

`npm run build` 后，把 `dist/index.html` 拖进 **Workers & Pages → Create → Pages → Upload assets**，或连接 GitHub 仓库，构建命令 `npm run build`、输出目录 `dist`。

### 方式三：Vercel

导入仓库，框架自动识别 Vite，构建命令 `npm run build`，输出目录 `dist`。

## 绑定自己的域名

### GitHub Pages

1. 仓库 **Settings → Pages → Custom domain** 填 `fengziyi.com`，保存（GitHub 会在仓库里生成 `CNAME` 文件并提交）。
2. 到域名解析后台加记录：

| 主机记录 | 类型 | 记录值 |
| --- | --- | --- |
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `www` | CNAME | `<用户名>.github.io` |

3. 等 DNS 生效后勾选 **Enforce HTTPS**。

> 用了自定义域名后，想同时保留 `github.io` 地址也可以，但建议在域名侧做 301，别让两个地址并存。

### Cloudflare Pages / Vercel

在项目设置里加 Custom domain，按提示加一条 `CNAME` 指向平台给的地址；根域名用平台提供的 IP 或把 NS 托管到 Cloudflare。

## 导出长图 / PDF

页面是滚动动效，直接打印会白屏，需要先灌终态：

- 加参数 `?static` 打开页面可跳过开场动画，直接到终态（供截图 / 打印用）。
- 导出脚本思路：Playwright 打开 `index.html?static` → 逐屏滚动触发所有进场 → 再全文截图得到长图；打印则额外注入 print 样式（隐藏光标、左侧导航、横向 rail 改竖排）。

## 目录结构

```
.
├── index.html                  # 外壳 + SEO / 分享卡片
├── package.json
├── vite.config.js              # singlefile 配置
├── public/.nojekyll            # GitHub Pages 用，避免 Jekyll 处理
├── docs/preview.jpg            # README 预览图
├── .github/workflows/deploy.yml
└── src
    ├── data.js                 # ★ 全部文案与数字
    ├── styles.css              # 全部样式
    ├── motion.js               # GSAP 动效编排
    ├── App.jsx                 # 页面顺序：Hero → 经历 → 运营 → 优势 → 联系
    ├── assets/                 # 四张配图
    └── components/             # 各区块组件
```

## 说明

内容与数据为个人求职材料，请勿直接挪用作他人作品集。
