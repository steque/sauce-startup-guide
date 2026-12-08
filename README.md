# 酱创指南（Sauce Startup Guide）

> 从零开始做复合调味酱 — 食品创业知识指南与项目规划工具

[![Deploy to GitHub Pages](https://github.com/yuxinrun/sauce-startup-guide/actions/workflows/deploy.yml/badge.svg)](https://github.com/yuxinrun/sauce-startup-guide/actions/workflows/deploy.yml)

## 项目简介

酱创指南是一个面向中国大陆食品创业新手的知识型网站。用简单易懂的中文，帮助普通人了解复合调味酱料行业，学习如何从 OEM 代工起步，逐步建立自有品牌，最终判断是否需要自建工厂。

**在线访问：** [https://yuxinrun.github.io/sauce-startup-guide/](https://yuxinrun.github.io/sauce-startup-guide/)

## 页面结构

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | `/` | Hero 品牌页，项目介绍，创业路线预览 |
| 行业入门 | `/guide` | 零基础入门，解释行业术语 |
| 产品选择 | `/products` | 5 款适合新手的产品分析 |
| 创业路线 | `/roadmap` | 8 阶段可视化时间线 |
| OEM 指南 | `/oem` | 代工全流程 + 考察清单 + 供应商评分 |
| 工厂建设 | `/factory` | 建厂评估、布局示意、工艺流程图 |
| 创业预算 | `/budget` | 交互式预算计算器 + 饼图/柱状图 |
| 成本计算 | `/calculator` | 单瓶酱料成本计算器 |
| 成功案例 | `/cases` | 8 个国内外品牌案例研究 |
| 法规合规 | `/compliance` | 食品法规、SC 证、标签合规 |
| 常见问题 | `/faq` | 10 个新手最关心的问题 |
| 关于本站 | `/about` | 网站定位、免责声明 |

## 主要功能

- 🏠 **独立 Hero 首页** — 完整品牌视觉的 Landing Page
- 📊 **交互式预算计算器** — 支持滑块调整、饼图/柱状图实时更新，300/420/500 万预设
- 🧮 **产品成本计算器** — 单瓶酱料成本拆解，盈亏平衡分析
- ✅ **OEM 工厂考察清单** — 20 项可勾选检查项 + 供应商评分工具
- 🗺️ **8 阶段创业路线图** — 每个阶段的时间/费用/完成标准/常见错误
- 📈 **Recharts 图表** — 饼图、环形图、柱状图，移动端自适应
- 📱 **全响应式** — 手机、平板、PC 自适应布局
- 🔍 **SEO 友好** — 语义化 HTML、OG 标签、sitemap、robots.txt

## 页面截图

### 桌面端

| 首页 Hero | 创业预算计算器 |
|:---:|:---:|
| ![首页](public/screenshot-home.png) | ![预算](public/screenshot-budget.png) |

| OEM 代工指南 | 创业路线图 |
|:---:|:---:|
| ![OEM](public/screenshot-oem.png) | ![路线](public/screenshot-roadmap.png) |

### 移动端

| 首页移动端 |
|:---:|
| ![移动端](public/screenshot-mobile.png) |

> 💡 截图使用本地开发服务器生成。部署后可在 GitHub Pages 上查看实际效果。

## 技术栈

- **框架：** React 18 + TypeScript
- **构建：** Vite 6
- **样式：** Tailwind CSS 3
- **图标：** Lucide React
- **图表：** Recharts 2
- **路由：** React Router 6 (Hash Router)
- **部署：** GitHub Pages + GitHub Actions

## 本地开发

### 前提条件

- Node.js 18+ 
- npm 9+

### 安装与运行

```bash
# 克隆仓库
git clone https://github.com/yuxinrun/sauce-startup-guide.git
cd sauce-startup-guide

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 预览构建结果
npm run preview
```

开发服务器默认运行在 `http://localhost:5173`。

## GitHub Pages 部署

### 自动部署（推荐）

本仓库已配置 GitHub Actions 自动部署。推送到 `main` 分支后自动触发构建和部署。

### 首次部署步骤

1. **创建 GitHub 仓库**
   ```bash
   # 在 GitHub 上创建名为 sauce-startup-guide 的仓库
   # 然后将代码推送到该仓库
   git remote add origin https://github.com/你的用户名/sauce-startup-guide.git
   git branch -M main
   git push -u origin main
   ```

2. **启用 GitHub Pages**
   - 进入仓库 Settings → Pages
   - Source 选择 "GitHub Actions"
   - 推送代码到 main 分支，自动触发部署

3. **检查部署状态**
   - 进入仓库 Actions 标签页
   - 查看 deploy.yml 工作流运行状态
   - 部署成功后访问 `https://你的用户名.github.io/sauce-startup-guide/`

### 绑定自定义域名

1. 在 `vite.config.ts` 中将 `base` 改为 `'/'`：
   ```ts
   base: '/',  // 从 '/sauce-startup-guide/' 改为 '/'
   ```

2. 在仓库 Settings → Pages → Custom domain 填入你的域名

3. DNS 配置：
   - 添加 CNAME 记录指向 `你的用户名.github.io`
   - 或添加 A 记录指向 GitHub Pages IP（详见 GitHub 文档）

4. 勾选 "Enforce HTTPS"

5. 重新推送代码触发部署

### 部署失败排查

| 问题 | 解决方法 |
|------|----------|
| 首页白屏 | 检查 `vite.config.ts` 中 `base` 路径是否正确 |
| 图片 404 | 确认静态资源放在 `public/` 目录下 |
| 刷新页面 404 | 本仓库使用 Hash 路由，一般不会有此问题 |
| Actions 构建失败 | 查看 Actions 日志，检查 Node.js 版本和依赖 |
| Pages 未更新 | 等待 1-2 分钟，或检查 Actions 是否成功 |

## 项目结构

```
sauce-startup-guide/
├── .github/workflows/
│   └── deploy.yml           # GitHub Actions 自动部署
├── public/
│   ├── favicon.svg           # 网站图标
│   ├── 404.html              # 404 页面（处理刷新）
│   ├── robots.txt            # SEO
│   └── sitemap.xml           # 站点地图
├── src/
│   ├── components/           # 共享组件
│   │   ├── Navbar.tsx        # 导航栏
│   │   ├── Footer.tsx        # 页脚
│   │   ├── BackToTop.tsx     # 返回顶部按钮
│   │   ├── ScrollToTop.tsx   # 路由切换自动滚动
│   │   ├── StatCard.tsx      # 统计卡片
│   │   ├── FeatureCard.tsx   # 特性卡片
│   │   ├── FAQAccordion.tsx  # FAQ 折叠面板
│   │   └── SourceCitation.tsx # 来源引用
│   ├── pages/                # 页面组件
│   │   ├── Home.tsx          # 首页
│   │   ├── Guide.tsx         # 行业入门
│   │   ├── Products.tsx      # 产品选择
│   │   ├── Roadmap.tsx       # 创业路线
│   │   ├── Oem.tsx           # OEM 指南
│   │   ├── Factory.tsx       # 工厂建设
│   │   ├── Budget.tsx        # 创业预算
│   │   ├── Calculator.tsx    # 成本计算
│   │   ├── Cases.tsx         # 成功案例
│   │   ├── Compliance.tsx    # 法规合规
│   │   ├── Faq.tsx           # 常见问题
│   │   ├── About.tsx         # 关于本站
│   │   └── NotFound.tsx      # 404 页面
│   ├── App.tsx               # 应用路由
│   ├── main.tsx              # 应用入口
│   ├── index.css             # 全局样式（含 Tailwind）
│   └── vite-env.d.ts         # Vite 类型声明
├── index.html                # HTML 入口
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## 内容声明

⚠️ **重要：**

- 本站内容仅供**学习参考**和**初步决策**，不构成法律、食品安全或财务专业意见。
- 所有成本和预算数据均为**规划假设**，不代表设备报价、行业均价或盈利保证。
- 案例研究中的企业经营数据来自企业官网、上市公司年报和可信媒体报道，**不代表投资回报承诺**。
- 法规内容已注明核实日期（2024年12月），请在正式操作前到官方渠道核实最新要求。
- 内容不应暗示创业一定赚钱。

## License

MIT License — 详见 [LICENSE](LICENSE) 文件。

---

Made with ❤️ by [鱼心快跑](https://yuxin.run)