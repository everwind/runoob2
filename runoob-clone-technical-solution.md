# 菜鸟教程复刻项目技术方案

## 1. 文档信息

- 文档名称：菜鸟教程复刻项目技术方案
- 关联 PRD：`/Users/zengzengfeng/Downloads/workspace/runoob2/runoob-clone-prd.md`
- 输出路径：`/Users/zengzengfeng/Downloads/workspace/runoob2/runoob-clone-technical-solution.md`
- 文档版本：V1.0
- 编写日期：2026-06-07
- 适用对象：前端工程师、后端工程师、测试工程师、运维工程师、内容运营

## 2. 技术目标

基于 PRD 构建一个中文编程学习平台，重点复刻菜鸟教程的信息架构、页面布局和核心学习体验，同时避免直接复制原站受版权保护的教程正文、图片、Logo 和用户数据。

### 2.1 核心建设目标

- 支持首页教程分类矩阵。
- 支持教程三栏阅读布局。
- 支持 Markdown/MDX 教程内容渲染。
- 支持代码高亮、复制和在线运行。
- 支持站内搜索。
- 支持开发工具集合。
- 支持参考手册、测验、笔记、收藏等可扩展模块。
- 支持 SEO、响应式、静态生成和后续后台运营。

### 2.2 MVP 技术范围

MVP 阶段优先实现：

1. 首页
2. 教程分类矩阵
3. 教程详情页
4. 左侧章节目录
5. 代码块高亮与复制
6. HTML/CSS/JS 在线编辑器
7. 基础搜索
8. 工具页基础版
9. 响应式布局
10. 静态内容数据源

暂缓实现：

- 用户登录
- 用户笔记
- 测验考试
- 后台管理
- 服务端代码运行
- 全文搜索引擎
- 个性化推荐

## 3. 总体技术选型

## 3.1 推荐方案

| 层级 | 技术 | 说明 |
|---|---|---|
| 前端框架 | Next.js 15 | 支持 SSR、SSG、SEO、路由和 API Routes |
| UI 框架 | React 19 | 组件化构建页面 |
| 样式方案 | Tailwind CSS | 快速实现响应式布局和统一视觉规范 |
| 内容格式 | Markdown / MDX | 教程正文、手册、笔记内容结构化管理 |
| 代码高亮 | Shiki | 高质量代码高亮，支持多语言 |
| 在线编辑器 | Monaco Editor 或 CodeMirror 6 | 实现代码编辑、行号、语法高亮 |
| 数据库 | PostgreSQL | 后续支持教程、用户、笔记、题库等数据 |
| ORM | Prisma | 类型安全的数据访问 |
| 搜索 | MVP 使用本地索引，增强版使用 Meilisearch | 支持关键词检索和高亮 |
| 缓存 | Redis | 缓存热门教程、搜索建议、会话 |
| 鉴权 | NextAuth.js / Auth.js | 后续用户体系 |
| 部署 | Docker + Nginx 或 Vercel | 根据部署环境选择 |
| 测试 | Vitest + Playwright | 单元测试和端到端测试 |

## 3.2 选型理由

- Next.js 适合教程类站点，能同时支持静态生成、服务端渲染、动态路由和 SEO。
- Markdown/MDX 便于内容运营，教程正文可独立于代码维护。
- Tailwind CSS 能快速复刻原站密集型信息布局，并降低样式维护成本。
- Shiki 适合教程站代码块展示，视觉效果稳定。
- Monaco Editor 功能强，适合在线 IDE；CodeMirror 更轻量，适合 MVP。
- PostgreSQL 能覆盖教程、章节、笔记、题库、用户资产等结构化数据。

## 4. 系统架构

```mermaid
flowchart TD
    Browser[浏览器]
    NextApp[Next_App]
    ContentLayer[内容加载层]
    LocalContent[本地Markdown内容]
    ApiLayer[API服务]
    Database[PostgreSQL]
    SearchIndex[搜索索引]
    RedisCache[Redis缓存]
    CodeRunner[代码运行沙箱]
    AdminCMS[运营后台]

    Browser --> NextApp
    NextApp --> ContentLayer
    ContentLayer --> LocalContent
    NextApp --> ApiLayer
    ApiLayer --> Database
    ApiLayer --> SearchIndex
    ApiLayer --> RedisCache
    ApiLayer --> CodeRunner
    AdminCMS --> ApiLayer
```

### 4.1 架构分层

1. 表现层
   - 页面路由
   - UI 组件
   - 响应式布局
   - 客户端交互

2. 内容层
   - 教程 Markdown
   - 示例代码
   - 分类配置
   - 参考手册数据

3. API 层
   - 搜索接口
   - 示例运行接口
   - 收藏接口
   - 笔记接口
   - 测验接口

4. 数据层
   - PostgreSQL 主数据
   - Redis 缓存
   - 搜索索引
   - 对象存储资源

5. 运营层
   - 教程管理
   - 章节管理
   - 工具管理
   - 题库管理
   - 用户笔记审核

## 5. 推荐目录结构

```text
runoob2/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   ├── tutorials/
│   │   ├── page.tsx
│   │   └── [tutorialSlug]/
│   │       └── [chapterSlug]/page.tsx
│   ├── try/
│   │   └── page.tsx
│   ├── tools/
│   │   ├── page.tsx
│   │   └── [toolSlug]/page.tsx
│   ├── references/
│   │   └── page.tsx
│   ├── quiz/
│   │   └── page.tsx
│   ├── notes/
│   │   └── page.tsx
│   ├── search/
│   │   └── page.tsx
│   └── api/
│       ├── search/route.ts
│       ├── examples/run/route.ts
│       └── tools/[toolSlug]/route.ts
├── components/
│   ├── layout/
│   ├── tutorial/
│   ├── editor/
│   ├── search/
│   ├── tools/
│   └── ui/
├── content/
│   ├── categories.ts
│   ├── tutorials/
│   │   └── html/
│   │       ├── meta.json
│   │       ├── html-tutorial.mdx
│   │       └── examples/
│   ├── references/
│   └── tools/
├── lib/
│   ├── content.ts
│   ├── search.ts
│   ├── markdown.ts
│   ├── code-runner.ts
│   ├── seo.ts
│   └── utils.ts
├── prisma/
│   └── schema.prisma
├── public/
│   ├── images/
│   └── favicon.ico
├── tests/
│   ├── unit/
│   └── e2e/
├── next.config.ts
├── package.json
└── tsconfig.json
```

## 6. 路由设计

## 6.1 前台页面路由

| 页面 | 路由 | 渲染方式 | 优先级 |
|---|---|---|---|
| 首页 | `/` | SSG | P0 |
| 全部教程 | `/tutorials` | SSG | P0 |
| 教程章节 | `/tutorials/[tutorialSlug]/[chapterSlug]` | SSG | P0 |
| 兼容原站风格教程页 | `/[tutorialSlug]/[chapterSlug].html` | Rewrite/Redirect | P1 |
| 在线编辑器 | `/try?filename=xxx` | CSR + API | P0 |
| 工具首页 | `/tools` | SSG | P1 |
| 工具详情 | `/tools/[toolSlug]` | SSG/SSR | P1 |
| 参考手册 | `/references` | SSG | P1 |
| 搜索页 | `/search?q=xxx` | SSR/CSR | P0 |
| 测验页 | `/quiz` | SSG/SSR | P2 |
| 笔记页 | `/notes` | SSR | P2 |
| 用户中心 | `/user` | SSR/Auth | P2 |
| 管理后台 | `/admin` | SSR/Auth | P2 |

## 6.2 API 路由

| 接口 | 方法 | 说明 | MVP |
|---|---|---|---|
| `/api/categories` | GET | 获取教程分类 | 是 |
| `/api/tutorials` | GET | 获取教程列表 | 是 |
| `/api/tutorials/[slug]` | GET | 获取教程详情 | 是 |
| `/api/chapters/[slug]` | GET | 获取章节正文 | 是 |
| `/api/search` | GET | 搜索内容 | 是 |
| `/api/search/suggest` | GET | 搜索建议 | 否 |
| `/api/examples/run` | POST | 运行示例代码 | 是 |
| `/api/examples/save` | POST | 保存示例 | 否 |
| `/api/notes` | GET/POST | 获取或新增笔记 | 否 |
| `/api/quizzes` | GET | 获取测验列表 | 否 |
| `/api/quizzes/[id]/submit` | POST | 提交测验答案 | 否 |

## 7. 内容系统设计

## 7.1 MVP 内容来源

MVP 使用本地内容文件，不立即接入数据库后台。

内容文件包括：

- `content/categories.ts`：教程分类配置。
- `content/tutorials/{tutorialSlug}/meta.json`：教程元数据和章节目录。
- `content/tutorials/{tutorialSlug}/{chapterSlug}.mdx`：章节正文。
- `content/tutorials/{tutorialSlug}/examples/*.json`：示例代码。
- `content/tools/*.json`：工具配置。
- `content/references/*.json`：参考手册配置。

## 7.2 分类配置示例

```ts
export const categories = [
  {
    id: 'frontend',
    title: '前端开发',
    order: 3,
    tutorials: [
      {
        title: 'HTML',
        slug: 'html',
        description: 'HTML 是网页的标准标记语言。'
      }
    ]
  }
]
```

## 7.3 教程元数据示例

```json
{
  "id": "html",
  "title": "HTML 教程",
  "slug": "html",
  "description": "HTML 是网页的标准标记语言。",
  "chapters": [
    {
      "title": "HTML 简介",
      "slug": "html-tutorial",
      "order": 1
    },
    {
      "title": "HTML 编辑器",
      "slug": "html-editors",
      "order": 2
    }
  ]
}
```

## 7.4 MDX 正文规范

每篇教程正文使用 frontmatter 描述元信息：

```mdx
---
title: HTML 教程
summary: HTML 是创建网页的标准标记语言。
keywords: HTML, HTML教程, 网页开发
---

# HTML 教程

本章介绍 HTML 的基本概念。

<CodeExample id="tryhtml_basic" />
```

## 8. 前端组件设计

## 8.1 布局组件

| 组件 | 说明 |
|---|---|
| `SiteHeader` | 顶部品牌、搜索、主导航 |
| `MainNav` | 一级导航和下拉菜单 |
| `MobileNav` | 移动端汉堡菜单 |
| `SiteFooter` | 页脚链接、备案、版权信息 |
| `PageContainer` | 页面最大宽度和响应式容器 |

## 8.2 首页组件

| 组件 | 说明 |
|---|---|
| `HeroBanner` | 品牌标语和快捷入口 |
| `QuickLinks` | Vue、Bootstrap、AI、机器学习等快捷入口 |
| `TutorialCategoryGrid` | 全部教程分类矩阵 |
| `TutorialCard` | 教程卡片 |
| `LatestUpdates` | 最新更新列表 |
| `UtilityLinks` | 在线实例和字符集工具入口 |

## 8.3 教程页组件

| 组件 | 说明 |
|---|---|
| `TutorialLayout` | 教程三栏布局 |
| `ChapterSidebar` | 左侧章节目录 |
| `ChapterContent` | 教程正文渲染 |
| `RightRail` | 右侧推荐、工具、广告位 |
| `CodeBlock` | 代码高亮和复制 |
| `CodeExample` | 示例代码和尝试入口 |
| `PrevNextNav` | 上一篇和下一篇 |
| `NotePreview` | 用户笔记预览 |

## 8.4 在线编辑器组件

| 组件 | 说明 |
|---|---|
| `TryEditorPage` | 在线编辑器页面 |
| `EditorToolbar` | 运行、重置、复制、返回 |
| `CodeEditor` | Monaco/CodeMirror 编辑区 |
| `PreviewFrame` | iframe 预览区 |
| `RunStatus` | 运行状态和错误提示 |

## 8.5 工具组件

| 组件 | 说明 |
|---|---|
| `ToolGrid` | 工具集合列表 |
| `ToolCard` | 单个工具入口 |
| `JsonFormatter` | JSON 格式化工具 |
| `ColorPicker` | 拾色器工具 |
| `RandomGenerator` | 随机数生成器 |
| `Base64Tool` | Base64 编解码 |

## 9. 页面渲染策略

| 页面类型 | 策略 | 原因 |
|---|---|---|
| 首页 | SSG | 内容更新频率低，SEO 重要 |
| 教程页 | SSG + ISR | 教程内容稳定，可增量更新 |
| 参考手册 | SSG | 查阅型内容，适合静态生成 |
| 工具页 | SSG/CSR | 页面静态，工具逻辑客户端执行 |
| 搜索页 | SSR/CSR | 根据查询实时变化 |
| 笔记页 | SSR | 用户内容动态更新 |
| 测验页 | SSR/CSR | 题库和答题状态动态 |
| 用户中心 | SSR | 依赖登录态 |
| 管理后台 | SSR | 权限控制和动态数据 |

## 10. 在线编辑器实现方案

## 10.1 MVP 运行方案

MVP 阶段只支持 HTML/CSS/JavaScript 前端代码运行。

运行流程：

```mermaid
sequenceDiagram
    participant User as 用户
    participant Editor as 编辑器
    participant Builder as 代码组装器
    participant Iframe as 沙箱预览

    User->>Editor: 修改示例代码
    User->>Editor: 点击运行
    Editor->>Builder: 传入HTML_CSS_JS
    Builder->>Builder: 生成完整HTML文档
    Builder->>Iframe: 写入srcdoc
    Iframe->>User: 展示运行结果
```

### 实现要点

- 使用 iframe `srcdoc` 注入运行结果。
- iframe 必须增加 `sandbox="allow-scripts"`。
- 禁止访问父页面对象。
- JS 运行错误通过 `window.onerror` 捕获并展示。
- CSS 和 HTML 可单独编辑，也可合并为单文件模式。

## 10.2 增强版运行方案

增强版支持 Python、Java、PHP、Go 等服务端语言时，需要独立代码运行服务。

```mermaid
flowchart TD
    Client[前端编辑器]
    Api[运行API]
    Queue[任务队列]
    Sandbox[容器沙箱]
    Result[结果存储]

    Client --> Api
    Api --> Queue
    Queue --> Sandbox
    Sandbox --> Result
    Result --> Api
    Api --> Client
```

### 沙箱要求

- 每次运行创建隔离容器或轻量沙箱。
- 限制 CPU、内存、运行时间和输出长度。
- 禁止网络访问或默认关闭外网访问。
- 禁止挂载敏感宿主机目录。
- 对用户代码进行敏感关键字和危险调用检测。
- 运行结果异步返回，超时返回错误。

## 11. 搜索实现方案

## 11.1 MVP 本地搜索

MVP 可在构建阶段生成搜索索引文件：

- `public/search-index.json`
- 包含教程标题、章节标题、摘要、分类、URL、关键词。
- 前端加载索引后使用 Fuse.js 或 MiniSearch 进行检索。

优点：

- 实现快。
- 无需后端服务。
- 对小规模内容性能足够。

缺点：

- 内容量大后索引文件变大。
- 不适合复杂分词和排序。

## 11.2 增强版全文搜索

增强版使用 Meilisearch：

- 支持中文分词。
- 支持搜索高亮。
- 支持 typo 容错。
- 支持类型筛选。
- 支持权重排序。

索引字段：

| 字段 | 说明 |
|---|---|
| id | 搜索文档 ID |
| type | tutorial/chapter/tool/reference/note/quiz |
| title | 标题 |
| summary | 摘要 |
| content | 正文纯文本 |
| category | 分类 |
| url | 跳转链接 |
| updatedAt | 更新时间 |

## 12. 数据库设计

## 12.1 核心表

MVP 可先不落库，V1.2 后接入数据库。

### categories

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 主键 |
| slug | varchar | 分类标识 |
| title | varchar | 分类名称 |
| description | text | 描述 |
| order | integer | 排序 |
| created_at | timestamp | 创建时间 |
| updated_at | timestamp | 更新时间 |

### tutorials

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 主键 |
| category_id | uuid | 分类 ID |
| slug | varchar | 教程标识 |
| title | varchar | 标题 |
| description | text | 描述 |
| status | varchar | 状态 |
| order | integer | 排序 |
| created_at | timestamp | 创建时间 |
| updated_at | timestamp | 更新时间 |

### chapters

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 主键 |
| tutorial_id | uuid | 教程 ID |
| parent_id | uuid | 父章节 ID |
| slug | varchar | 章节标识 |
| title | varchar | 标题 |
| summary | text | 摘要 |
| content | text | 正文 |
| order | integer | 排序 |
| status | varchar | 状态 |
| created_at | timestamp | 创建时间 |
| updated_at | timestamp | 更新时间 |

### examples

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 主键 |
| chapter_id | uuid | 所属章节 |
| slug | varchar | 示例标识 |
| title | varchar | 示例标题 |
| language | varchar | 语言 |
| code | text | 代码 |
| runnable | boolean | 是否可运行 |
| runtime | varchar | 运行环境 |
| created_at | timestamp | 创建时间 |

### users

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 主键 |
| email | varchar | 邮箱 |
| phone | varchar | 手机号 |
| nickname | varchar | 昵称 |
| avatar | varchar | 头像 |
| role | varchar | user/admin/editor |
| created_at | timestamp | 创建时间 |
| updated_at | timestamp | 更新时间 |

### notes

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 主键 |
| user_id | uuid | 用户 ID |
| chapter_id | uuid | 章节 ID |
| content | text | 笔记内容 |
| like_count | integer | 点赞数 |
| status | varchar | pending/approved/rejected/hidden |
| created_at | timestamp | 创建时间 |
| updated_at | timestamp | 更新时间 |

### quizzes

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 主键 |
| tutorial_id | uuid | 所属教程 |
| title | varchar | 测验名称 |
| description | text | 描述 |
| status | varchar | 状态 |
| created_at | timestamp | 创建时间 |

### questions

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 主键 |
| quiz_id | uuid | 测验 ID |
| type | varchar | single/multiple/boolean |
| stem | text | 题干 |
| options | jsonb | 选项 |
| answer | jsonb | 答案 |
| explanation | text | 解析 |
| difficulty | varchar | 难度 |

## 12.2 数据关系

```mermaid
flowchart TD
    Category[Category]
    Tutorial[Tutorial]
    Chapter[Chapter]
    Example[Example]
    User[User]
    Note[Note]
    Quiz[Quiz]
    Question[Question]
    Favorite[Favorite]

    Category --> Tutorial
    Tutorial --> Chapter
    Chapter --> Example
    Chapter --> Note
    User --> Note
    Tutorial --> Quiz
    Quiz --> Question
    User --> Favorite
    Favorite --> Tutorial
    Favorite --> Chapter
```

## 13. API 设计细节

## 13.1 通用响应格式

```json
{
  "success": true,
  "data": {},
  "message": "",
  "errorCode": ""
}
```

## 13.2 分页响应格式

```json
{
  "success": true,
  "data": {
    "items": [],
    "pagination": {
      "page": 1,
      "pageSize": 20,
      "total": 100
    }
  }
}
```

## 13.3 错误码规范

| 错误码 | 说明 |
|---|---|
| `BAD_REQUEST` | 请求参数错误 |
| `UNAUTHORIZED` | 未登录 |
| `FORBIDDEN` | 无权限 |
| `NOT_FOUND` | 资源不存在 |
| `VALIDATION_ERROR` | 数据校验失败 |
| `RATE_LIMITED` | 请求过于频繁 |
| `INTERNAL_ERROR` | 服务内部错误 |

## 14. 权限设计

## 14.1 角色定义

| 角色 | 权限 |
|---|---|
| 游客 | 浏览教程、搜索、使用基础工具、运行前端示例 |
| 注册用户 | 游客权限 + 收藏、笔记、测验记录、保存示例 |
| 编辑 | 管理教程、章节、示例、参考手册 |
| 管理员 | 全部权限、用户管理、审核、站点配置 |

## 14.2 鉴权方式

- 前台游客页面无需鉴权。
- 用户操作使用 Session 或 JWT。
- 后台管理接口必须校验登录态和角色权限。
- 高风险操作增加 CSRF 防护。

## 15. 安全方案

## 15.1 XSS 防护

- Markdown 渲染使用白名单过滤。
- 用户笔记禁止直接渲染未清洗 HTML。
- 代码示例页面与主页面隔离。
- 搜索关键词输出前转义。

## 15.2 在线编辑器安全

- 前端代码仅在 iframe sandbox 中运行。
- iframe 不允许访问父窗口。
- 禁止保存危险分享内容。
- 服务端语言运行必须容器隔离。

## 15.3 API 安全

- 参数校验使用 Zod。
- 数据库访问使用 Prisma 参数化查询。
- 接口限流。
- 上传文件校验 MIME、扩展名和大小。
- 管理后台操作记录审计日志。

## 15.4 内容安全策略

建议配置 CSP：

```text
default-src 'self';
script-src 'self' 'unsafe-inline';
style-src 'self' 'unsafe-inline';
img-src 'self' data: https:;
frame-src 'self';
connect-src 'self';
```

生产环境应根据第三方统计、CDN 和编辑器资源进一步收紧策略。

## 16. SEO 技术方案

## 16.1 页面元信息

每个教程和章节生成：

- `title`
- `description`
- `keywords`
- `canonical`
- Open Graph 信息
- JSON-LD 结构化数据

## 16.2 静态路径生成

教程页使用 `generateStaticParams` 生成静态路径。

```ts
export async function generateStaticParams() {
  const chapters = await getAllChapters()
  return chapters.map((chapter) => ({
    tutorialSlug: chapter.tutorialSlug,
    chapterSlug: chapter.slug
  }))
}
```

## 16.3 Sitemap

构建时生成：

- 首页
- 教程页
- 章节页
- 工具页
- 参考手册页
- 笔记页

## 16.4 URL 兼容

为复刻原站 URL 体验，可配置 rewrite：

```ts
async rewrites() {
  return [
    {
      source: '/:tutorialSlug/:chapterSlug.html',
      destination: '/tutorials/:tutorialSlug/:chapterSlug'
    }
  ]
}
```

## 17. 性能优化方案

## 17.1 前端性能

- 首页和教程页静态生成。
- 代码编辑器组件动态加载，避免进入普通教程页时加载 Monaco。
- Shiki 高亮结果可在构建期预渲染。
- 图片使用 Next Image 或静态懒加载。
- CSS 按需生成。
- 搜索索引分块加载。

## 17.2 服务端性能

- 热门教程缓存到 Redis。
- 搜索结果缓存短时间 TTL。
- API 增加分页。
- 数据库建立 slug、category_id、tutorial_id 索引。
- 后台列表页避免一次性加载大数据。

## 17.3 性能指标

| 指标 | 目标 |
|---|---|
| LCP | 小于 2.5s |
| FID/INP | 小于 200ms |
| CLS | 小于 0.1 |
| 首页 JS gzip | 小于 250KB |
| 搜索响应 | 小于 300ms |
| 教程页 TTFB | 小于 500ms |

## 18. 响应式实现方案

## 18.1 断点设计

| 断点 | 布局 |
|---|---|
| `xl >= 1200px` | 三栏教程页，首页 4 列卡片 |
| `lg >= 992px` | 三栏或右侧栏缩窄，首页 3 列卡片 |
| `md >= 768px` | 左目录 + 正文，右侧栏下沉 |
| `sm < 768px` | 单栏，目录抽屉，导航折叠 |
| `< 480px` | 卡片单列，按钮全宽，代码块横向滚动 |

## 18.2 移动端关键点

- 顶部导航使用抽屉菜单。
- 教程章节目录使用底部或侧边抽屉。
- 代码块保留横向滚动。
- 在线编辑器移动端上下分屏，桌面端左右分屏。
- 触控按钮高度不低于 44px。

## 19. 测试方案

## 19.1 单元测试

工具：Vitest + Testing Library。

覆盖范围：

- 分类数据加载。
- Markdown 解析。
- 搜索索引生成。
- URL 生成。
- 工具函数。
- API 参数校验。

## 19.2 组件测试

覆盖范围：

- `TutorialCard`
- `ChapterSidebar`
- `CodeBlock`
- `SearchBox`
- `ToolCard`
- `EditorToolbar`

## 19.3 E2E 测试

工具：Playwright。

核心用例：

1. 用户打开首页并进入 HTML 教程。
2. 用户在教程页切换章节。
3. 用户复制代码块。
4. 用户点击“尝试一下”进入编辑器。
5. 用户修改代码并运行查看结果。
6. 用户搜索 Python 并进入搜索结果。
7. 移动端打开导航菜单。

## 19.4 兼容性测试

- Chrome 最新版。
- Safari 最新版。
- Firefox 最新版。
- Edge 最新版。
- iOS Safari。
- Android Chrome。

## 20. 构建与部署方案

## 20.1 本地开发

```bash
npm install
npm run dev
```

建议脚本：

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest",
    "test:e2e": "playwright test",
    "generate:search": "tsx scripts/generate-search-index.ts"
  }
}
```

## 20.2 生产部署

### 方案 A：Vercel

适合快速上线：

- 自动构建。
- 自动 HTTPS。
- ISR 支持好。
- 适合前端和轻量 API。

### 方案 B：Docker + Nginx

适合自有服务器或云服务器：

```mermaid
flowchart TD
    User[用户]
    Nginx[Nginx]
    NextServer[Next服务]
    Postgres[PostgreSQL]
    Redis[Redis]
    Meili[Meilisearch]

    User --> Nginx
    Nginx --> NextServer
    NextServer --> Postgres
    NextServer --> Redis
    NextServer --> Meili
```

Docker 服务建议：

- `web`：Next.js 应用。
- `postgres`：数据库。
- `redis`：缓存。
- `meilisearch`：搜索。
- `runner`：代码运行服务，增强版启用。

## 21. 环境变量

```text
DATABASE_URL=postgresql://user:password@localhost:5432/runoob_clone
REDIS_URL=redis://localhost:6379
MEILISEARCH_HOST=http://localhost:7700
MEILISEARCH_API_KEY=change-me
NEXTAUTH_SECRET=change-me
NEXTAUTH_URL=http://localhost:3000
CODE_RUNNER_URL=http://localhost:4000
```

MVP 如果不接入数据库，可只保留前端和内容相关配置。

## 22. 迭代计划

## 22.1 第一阶段：静态站 MVP

周期建议：1 至 2 周。

交付内容：

- Next.js 项目初始化。
- 首页布局。
- 教程分类矩阵。
- 教程详情页三栏布局。
- MDX 内容渲染。
- 代码高亮和复制。
- 基础搜索索引。
- HTML/CSS/JS 在线编辑器。

## 22.2 第二阶段：内容和工具增强

周期建议：1 至 2 周。

交付内容：

- 参考手册页面。
- 工具页和若干工具实现。
- 最新更新。
- 搜索建议。
- Sitemap 和 SEO 优化。
- 响应式细节完善。

## 22.3 第三阶段：用户体系

周期建议：2 至 3 周。

交付内容：

- 登录/注册。
- 用户中心。
- 收藏。
- 本地书签。
- 用户笔记。
- 示例保存与分享。

## 22.4 第四阶段：测验和后台

周期建议：2 至 4 周。

交付内容：

- 测验题库。
- 答题记录。
- 错题本。
- 运营后台。
- 内容审核。
- 数据统计。

## 23. 关键技术风险

| 风险 | 影响 | 应对 |
|---|---|---|
| 内容版权 | 可能无法直接使用原站正文 | 只复刻结构，正文重新编写或使用自有内容 |
| 在线运行安全 | 用户代码可能攻击系统 | MVP 限制前端代码，增强版使用容器隔离 |
| 内容规模扩大 | 静态索引和构建变慢 | 后续迁移数据库和 Meilisearch |
| SEO 不达标 | 搜索流量受影响 | 使用 SSG/ISR、sitemap、结构化数据 |
| 编辑器体积大 | 首屏性能下降 | 动态导入编辑器，仅编辑器页加载 |
| 移动端三栏复杂 | 小屏体验差 | 目录抽屉化，右栏下沉或隐藏 |

## 24. 验收标准

## 24.1 MVP 技术验收

- 首页可展示完整教程分类矩阵。
- 教程详情页具备左目录、中正文、右辅助栏。
- 至少 3 个教程、每个教程至少 3 个章节可访问。
- 代码块具备语法高亮和复制按钮。
- 在线编辑器可运行 HTML/CSS/JS。
- 搜索可检索教程和章节标题。
- 移动端 375px 无横向滚动。
- 首页和教程页具备基础 SEO 元信息。

## 24.2 性能验收

- 首页 Lighthouse Performance 不低于 85。
- 首页 LCP 小于 2.5 秒。
- 教程页首屏 JS 不加载在线编辑器主包。
- 搜索响应在 MVP 内容规模下小于 300ms。

## 24.3 安全验收

- 用户输入内容经过转义或过滤。
- iframe 示例运行无法访问父页面。
- API 参数校验完整。
- 后台接口必须鉴权。
- Markdown 渲染不允许危险脚本执行。

## 25. 推荐开发顺序

1. 初始化 Next.js + TypeScript + Tailwind 项目。
2. 建立 `content` 内容数据结构。
3. 实现全站 Header、Footer、布局容器。
4. 实现首页教程分类矩阵。
5. 实现教程详情页三栏布局。
6. 接入 MDX 渲染和代码高亮。
7. 实现代码复制和示例跳转。
8. 实现在线编辑器。
9. 实现基础搜索。
10. 实现工具页基础版。
11. 补充 SEO、响应式和测试。

## 26. 后续可扩展方向

- 接入 CMS 或自研后台。
- 接入 Meilisearch 全文搜索。
- 接入 PostgreSQL 存储全部内容。
- 接入用户登录和收藏系统。
- 接入笔记审核和评论系统。
- 接入测验题库和错题本。
- 接入多语言代码运行沙箱。
- 接入访问统计和推荐系统。
