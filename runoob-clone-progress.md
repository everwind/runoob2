# 菜鸟教程复刻项目开发进度总结

## 1. 项目概况

- 项目目录：`/Users/zengzengfeng/Downloads/workspace/runoob2`
- 当前阶段：第一阶段静态站 MVP 已实现
- 技术栈：Next.js 16、React、TypeScript、CSS、静态内容数据
- 当前运行方式：`npm run dev`
- 当前访问地址：`http://localhost:3001`
- 端口说明：`3000` 被进程占用，Next.js 自动切换到 `3001`

## 2. 已完成文档

| 文档 | 路径 | 状态 |
|---|---|---|
| PRD 文档 | `runoob-clone-prd.md` | 已完成 |
| 技术方案 | `runoob-clone-technical-solution.md` | 已完成 |
| 开发进度总结 | `runoob-clone-progress.md` | 当前文档 |

## 3. 已完成 MVP 功能

### 3.1 项目初始化

- 已创建 Next.js 项目基础结构。
- 已配置 TypeScript。
- 已配置 Next.js 路由和构建脚本。
- 已安装项目依赖并生成 `package-lock.json`。
- 已将开发和构建命令切换为 Webpack 模式，规避当前环境 Turbopack 原生绑定不可用问题。

当前脚本：

```json
{
  "dev": "next dev --webpack",
  "build": "next build --webpack",
  "start": "next start",
  "lint": "next lint"
}
```

### 3.2 首页

已实现文件：`app/page.tsx`

已完成能力：

- 顶部品牌展示。
- 搜索入口。
- 主导航。
- 首页 Hero 区。
- 快捷技术入口。
- 全部教程分类矩阵。
- 教程卡片跳转。
- 响应式布局。

### 3.3 全部教程页

已实现文件：`app/tutorials/page.tsx`

已完成能力：

- 按分类展示教程。
- 教程卡片展示标题和描述。
- 已实现真实教程跳转。
- 暂未实现的占位教程统一跳转到 `/tutorials`，避免产生无效详情页链接。

### 3.4 教程详情页

已实现文件：`app/tutorials/[tutorialSlug]/[chapterSlug]/page.tsx`

已完成能力：

- 三栏布局：左侧章节目录、中间正文、右侧辅助栏。
- 章节目录高亮。
- 教程正文渲染。
- 示例代码展示。
- 代码复制按钮。
- “尝试一下”在线运行入口。
- 上一篇/下一篇切换。
- 静态路径生成。

当前已提供 3 个教程样例：

| 教程 | 章节数 | 状态 |
|---|---:|---|
| HTML 教程 | 3 | 已完成样例 |
| CSS 教程 | 3 | 已完成样例 |
| Python3 教程 | 3 | 已完成样例 |

### 3.5 在线编辑器

已实现文件：

- `app/try/page.tsx`
- `components/TryEditor.tsx`

已完成能力：

- 支持通过 `filename` 参数加载示例。
- 支持 HTML、CSS、JavaScript 三个编辑区。
- 支持运行按钮。
- 支持重置按钮。
- 使用 iframe `sandbox="allow-scripts"` 渲染运行结果。
- 适配桌面左右分屏与移动端上下分屏。

示例访问：

- `/try?filename=tryhtml_basic`
- `/try?filename=trycss_basic`

### 3.6 搜索页

已实现文件：

- `app/search/page.tsx`
- `lib/search.ts`

已完成能力：

- 支持按关键词搜索教程和章节。
- 支持结果类型展示。
- 支持结果跳转。
- 支持无结果兜底提示。

示例访问：

- `/search?q=python`
- `/search?q=html`
- `/search?q=css`

### 3.7 工具页

已实现文件：

- `app/tools/page.tsx`
- `content/tools.ts`

已完成能力：

- 展示工具卡片。
- 已提供 JSON 格式化、拾色器、随机数生成器、HTML 在线实例等入口。
- JSON 格式化工具目前为 MVP 页面结构和输入区，具体格式化逻辑待增强。

### 3.8 公共布局和组件

已实现文件：

- `app/layout.tsx`
- `app/globals.css`
- `components/SiteHeader.tsx`
- `components/SiteFooter.tsx`
- `components/CodeBlock.tsx`
- `components/CopyButton.tsx`

已完成能力：

- 全站 Header。
- 全站 Footer。
- 全局样式。
- 响应式容器。
- 教程代码块。
- 浏览器剪贴板复制。

## 4. 当前项目结构

```text
runoob2/
├── app/
│   ├── search/page.tsx
│   ├── tools/page.tsx
│   ├── try/page.tsx
│   ├── tutorials/
│   │   ├── page.tsx
│   │   └── [tutorialSlug]/[chapterSlug]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── CodeBlock.tsx
│   ├── CopyButton.tsx
│   ├── SiteFooter.tsx
│   ├── SiteHeader.tsx
│   └── TryEditor.tsx
├── content/
│   ├── tools.ts
│   └── tutorials.ts
├── lib/
│   ├── content.ts
│   ├── search.ts
│   └── urls.ts
├── public/
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── runoob-clone-prd.md
├── runoob-clone-technical-solution.md
├── runoob-clone-progress.md
└── tsconfig.json
```

## 5. 构建与运行状态

### 5.1 构建状态

已执行并通过：

```bash
npm run build
```

构建结果：成功。

已生成页面类型：

- `/`：静态首页
- `/tools`：静态工具页
- `/tutorials`：静态教程列表页
- `/tutorials/[tutorialSlug]/[chapterSlug]`：SSG 教程详情页
- `/search`：动态搜索页
- `/try`：动态在线编辑器页

### 5.2 开发服务状态

当前开发服务正在运行：

```bash
npm run dev
```

服务地址：

```text
http://localhost:3001
```

后台日志显示多个页面已成功访问，状态码为 `200`。

## 6. 已处理的问题

### 6.1 npm install 初次卡住

现象：

- 初次执行 `npm install` 长时间无输出。

处理：

- 停止后台任务。
- 改用 npm 镜像源安装：

```bash
npm install --registry=https://registry.npmmirror.com
```

结果：

- 依赖安装成功。

### 6.2 Turbopack 不支持当前环境

现象：

- `next build` 和 `next dev` 默认启用 Turbopack。
- 当前 `darwin/arm64` 环境中 Next.js 原生 SWC 绑定异常，Turbopack 无法运行。

处理：

- 将构建命令改为：

```bash
next build --webpack
```

- 将开发命令改为：

```bash
next dev --webpack
```

结果：

- 构建成功。
- 开发服务成功启动。

### 6.3 首页占位教程链接可能指向不存在页面

现象：

- 首页和全部教程页中部分教程为占位数据，未创建详情页。

处理：

- 新增 `lib/urls.ts`。
- 已实现真实教程跳转到首章。
- 未实现教程统一跳转到 `/tutorials`。

结果：

- 避免点击占位教程进入 404。

## 7. 当前已知提示和风险

### 7.1 SWC 原生绑定警告

日志中仍有提示：

```text
Attempted to load @next/swc-darwin-arm64, but an error occurred
```

影响：

- 当前不阻塞运行和构建。
- Next.js 已使用 WASM 绑定，并通过 Webpack 模式正常运行。

后续建议：

- 如需彻底消除警告，可清理 `node_modules` 和 lock 文件后重新安装，或固定 Next.js 版本。

### 7.2 Hydration mismatch 提示

日志中出现 hydration mismatch 提示，差异属性包括：

- `nighteye="disabled"`
- `data-new-gr-c-s-check-loaded`
- `data-gr-ext-installed`

判断：

- 这些属性来自浏览器插件，如夜间模式插件或 Grammarly。
- 当前不是项目代码导致的核心问题。

影响：

- 不影响页面访问。
- 不影响 MVP 功能验证。

### 7.3 工具页功能仍为 MVP 雏形

当前 JSON 格式化工具只完成页面结构，尚未实现真实格式化逻辑。

### 7.4 MDX 尚未真实接入

技术方案中规划了 MDX 内容渲染，但当前 MVP 为静态 TypeScript 数据结构驱动，尚未接入真实 MDX 文件解析。

## 8. 当前可访问页面

| 页面 | 地址 | 状态 |
|---|---|---|
| 首页 | `http://localhost:3001/` | 可访问 |
| 全部教程 | `http://localhost:3001/tutorials` | 可访问 |
| HTML 教程 | `http://localhost:3001/tutorials/html/html-tutorial` | 可访问 |
| CSS 教程 | `http://localhost:3001/tutorials/css/css-tutorial` | 可访问 |
| Python3 教程 | `http://localhost:3001/tutorials/python3/python3-tutorial` | 可访问 |
| 在线编辑器 | `http://localhost:3001/try?filename=tryhtml_basic` | 可访问 |
| 搜索页 | `http://localhost:3001/search?q=python` | 可访问 |
| 工具页 | `http://localhost:3001/tools` | 可访问 |

## 9. 第一阶段完成度评估

| 交付项 | 状态 | 说明 |
|---|---|---|
| Next.js 项目初始化 | 已完成 | 已可构建和运行 |
| 首页布局 | 已完成 | Hero、导航、分类矩阵已实现 |
| 教程分类矩阵 | 已完成 | 多分类、多教程卡片已实现 |
| 教程详情页三栏布局 | 已完成 | 目录、正文、右栏已实现 |
| MDX 内容渲染 | 部分完成 | 当前用 TS 静态数据替代，后续可迁移 MDX |
| 代码高亮和复制 | 部分完成 | 复制已完成，高亮为基础 pre/code 展示 |
| 基础搜索索引 | 已完成 | 基于静态教程数据搜索 |
| HTML/CSS/JS 在线编辑器 | 已完成 | 可编辑、运行、重置 |
| 构建验证 | 已完成 | `npm run build` 成功 |
| 本地启动 | 已完成 | `http://localhost:3001` 运行中 |

## 10. 建议下一步

建议进入第二阶段：内容和工具增强。

优先级建议：

1. 接入真实 MDX 内容文件，替换 TS 字符串正文。
2. 增强代码高亮，引入 Shiki 或 Prism。
3. 完成 JSON 格式化、拾色器、随机数生成器的真实工具逻辑。
4. 增加 sitemap 和基础 SEO 结构化数据。
5. 增加搜索建议和更完整的搜索索引。
6. 增加更多教程样例和章节内容。
7. 修复或规避 SWC 原生绑定警告。
