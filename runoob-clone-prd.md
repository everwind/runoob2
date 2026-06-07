# 菜鸟教程（runoob.com）精准复刻项目 PRD

## 1. 文档信息

- 文档名称：菜鸟教程网站复刻产品需求文档
- 目标站点：https://www.runoob.com/
- 输出目录：`/Users/zengzengfeng/Downloads/workspace/runoob2/runoob-clone-prd.md`
- 文档版本：V1.0
- 编写日期：2026-06-07
- 适用对象：产品、设计、前端、后端、测试、内容运营

## 2. 项目背景

菜鸟教程（RUNOOB）是面向中文用户的在线编程学习与技术参考平台，核心能力包括免费教程、在线实例、参考手册、在线工具、用户笔记、测验考试、本地书签等。站点覆盖前端、后端、数据库、AI、数据科学、移动开发、DevOps、编程语言、计算机基础等多个技术方向。

本项目目标是在不直接复制受版权保护正文内容的前提下，精准复刻其产品结构、页面布局、交互体验、内容组织方式和核心功能，构建一个可扩展的中文技术学习平台。

## 3. 产品定位

### 3.1 产品愿景

打造一个面向中文用户的编程学习与技术查询平台，帮助初学者和开发者通过教程、示例、工具、测验和笔记快速完成学习与查阅。

### 3.2 核心价值

- 低门槛：以中文教程和入门路径降低学习成本。
- 高效率：通过在线实例、参考手册和搜索快速查找知识点。
- 可实践：提供可运行代码示例和在线编辑器。
- 可沉淀：支持用户笔记、收藏、本地书签和测验记录。
- 可扩展：支持多技术分类、多教程、多工具、多题库持续运营。

### 3.3 目标用户

| 用户类型 | 需求 | 典型场景 |
|---|---|---|
| 编程初学者 | 系统学习基础语法和概念 | 学 HTML、Python、SQL 入门 |
| 在校学生 | 查资料、做作业、练习题 | 查标签、语法、代码示例 |
| 初中级开发者 | 快速查询 API 和示例 | 查 CSS 属性、JS 方法、SQL 语句 |
| 内容运营 | 发布教程、维护分类、管理笔记 | 新增 AI Agent、Vue3、Python 内容 |
| 教育培训机构 | 组织课程和测验 | 用教程和题库辅助教学 |

## 4. 竞品与参考边界

### 4.1 参考对象

- 菜鸟教程：首页、教程页、工具页、笔记页、测验页、参考手册、在线实例。
- W3Schools：教程加示例的学习路径。
- MDN：参考手册和技术文档。
- LeetCode / 牛客：题库和测验体验。

### 4.2 复刻边界

需要复刻：

- 信息架构与导航层级。
- 教程分类矩阵。
- 三栏教程阅读布局。
- 代码示例与在线运行入口。
- 用户笔记、测验、工具、参考手册入口。
- 页脚信息组织方式。
- 响应式布局体验。

直接复制：

- 原站教程正文大段内容。
- 原站图片、商标、Logo 源文件。
- 原站专有用户数据、评论数据和后台系统。
- 任何未授权广告素材或第三方受限资源。

## 5. 总体信息架构

```mermaid
flowchart TD
    Home[首页]
    TutorialHub[全部教程]
    Tools[菜鸟工具]
    Notes[菜鸟笔记]
    References[参考手册]
    Quizzes[测验考试]
    Bookmarks[本地书签]
    Search[站内搜索]
    UserCenter[用户中心]
    Admin[运营后台]

    Home --> TutorialHub
    Home --> Tools
    Home --> Notes
    Home --> References
    Home --> Quizzes
    Home --> Bookmarks
    Home --> Search
    UserCenter --> Notes
    UserCenter --> Bookmarks
    Admin --> TutorialHub
    Admin --> Tools
    Admin --> Quizzes
```

## 6. 一级导航需求

顶部主导航应包含：

1. 首页
2. 菜鸟工具
3. 菜鸟笔记
4. 参考手册
5. 用户笔记
6. 测验/考试
7. 本地书签
8. 搜索入口
9. 登录/注册或用户头像

导航交互要求：

- 鼠标悬停可展开下拉菜单。
- 参考手册下拉展示：HTML 手册、JavaScript、CSS 1/2/3、Zepto 中文手册、Flat UI、PostgreSQL 手册等。
- 测验下拉展示：HTML 测验、HTML5 测验、XHTML 测验、CSS 测验、JavaScript 测验、jQuery 测验、XML 测验、ASP 测验、PHP 测验、SQL 测验、Python 测验等。
- 移动端折叠为汉堡菜单。
- 当前页面所属导航高亮。

## 7. 教程分类体系

首页“全部教程”按技术方向分组展示，每个分组包含多个教程卡片。

### 7.1 Python / 数据科学

- Python3
- Python2.x
- FastAPI
- Flask
- Django
- NumPy
- Pandas
- SciPy
- Matplotlib
- Dash
- Jupyter Notebook
- Pillow
- 量化交易
- R
- Julia

### 7.2 AI / 智能开发

- AI Agent
- Skills
- Codex
- Claude Code
- OpenCode
- Ollama
- TensorFlow
- PyTorch
- Scikit-learn
- 机器学习
- LangChain
- 自然语言处理 NLP
- OpenCV
- Selenium
- Playwright

### 7.3 前端开发

- HTML
- HTML5
- CSS
- CSS3
- JavaScript
- HTML DOM
- TypeScript
- AJAX
- JSON
- Tailwind CSS
- Bootstrap4
- Bootstrap5
- Foundation
- Vue.js
- Vue3
- React
- Next.js
- AngularJS
- Angular
- jQuery
- jQuery UI
- jQuery EasyUI
- ECharts
- Chart.js
- Highcharts
- Google 地图
- SVG
- Font Awesome

### 7.4 后端开发

- Node.js
- Electron
- PHP
- Java
- Go
- Rust
- C#
- Servlet
- JSP
- ASP
- AppML
- VBScript
- Swagger
- RESTful API
- Docker
- Linux
- ZooKeeper

### 7.5 数据库

- SQL
- MySQL
- PostgreSQL
- SQLite
- MongoDB
- Redis
- Memcached

### 7.6 移动开发

- Android
- Flutter
- Ionic
- jQuery Mobile
- Swift
- Kotlin

### 7.7 DevOps / 工程化

- Git
- SVN
- CMake
- Maven
- VS Code
- Obsidian
- PyCharm
- Eclipse
- Markdown

### 7.8 编程语言

- C
- C++
- Zig
- Scala
- Ruby
- Perl
- Lua
- 汇编语言
- Verilog

### 7.9 计算机基础

- 数据结构与算法
- 设计模式
- Python 设计模式
- 正则表达式
- HTTP
- TCP/IP
- 网络协议
- W3C

### 7.10 XML / Web Service

- XML
- DTD
- XML DOM
- XSLT
- XPath
- XQuery
- XLink
- XPointer
- XML Schema
- XSL-FO
- Web Service
- WSDL
- SOAP
- RSS
- RDF

### 7.11 .NET

- ASP.NET
- MVC
- Razor
- Web Forms
- Web Pages
- PowerShell

### 7.12 网站建设

- 网站建设指南
- 浏览器信息
- 网站主机教程
- 网站品质

## 8. 页面需求

## 8.1 首页

### 页面目标

让用户快速进入教程、工具、笔记、参考手册和测验模块。

### 页面结构

1. 顶部品牌区
   - Logo / 站点名称
   - 标语：学的不仅是技术，更是梦想
   - 搜索入口
   - 登录/注册入口

2. 顶部导航区
   - 首页
   - 菜鸟工具
   - 菜鸟笔记
   - 参考手册
   - 用户笔记
   - 测验/考试
   - 本地书签

3. 快捷推荐区
   - Vue3 教程
   - Vue2 教程
   - Bootstrap3 / Bootstrap4 / Bootstrap5
   - 机器学习
   - PyTorch
   - TensorFlow
   - Sklearn
   - NLP
   - AI Agent
   - Ollama

4. 全部教程区
   - 按分类展示教程卡片。
   - 每张卡片包含标题、短描述、唯一 slug、跳转链接。
   - 卡片标题格式参考“【学习 Python】”。

5. 侧边/底部辅助区
   - 在线实例
   - 字符集与工具
   - 最新更新
   - 站点信息

6. 页脚
   - 意见反馈
   - 免责声明
   - 关于我们
   - 文章归档
   - Copyright 和备案信息

### 首页交互

- 点击教程卡片进入对应教程详情页。
- 点击分类标题可进入分类列表页。
- 搜索框输入关键词后跳转搜索结果页。
- 顶部导航支持下拉菜单。
- 移动端教程矩阵改为单列或双列。

### 首页验收标准

- 首屏展示品牌、导航、搜索和主要分类入口。
- 全部教程至少支持 12 个分类分组。
- 移动端 375px 宽度下无横向滚动。
- 分类卡片点击可跳转到教程页。

## 8.2 教程详情页

### 页面目标

提供结构化教程阅读、章节导航、代码示例运行和用户笔记能力。

### 页面结构

```mermaid
flowchart LR
    LeftSidebar[左侧章节目录]
    MainContent[中间教程正文]
    RightSidebar[右侧辅助内容]
    PrevNext[上一篇下一篇]
    Notes[用户笔记]

    LeftSidebar --> MainContent
    MainContent --> PrevNext
    MainContent --> Notes
    RightSidebar --> MainContent
```

### 三栏布局

1. 左侧章节目录
   - 当前教程名称。
   - 当前教程章节列表。
   - 相关教程分组。
   - 当前章节高亮。
   - 支持目录滚动。

2. 中间正文
   - 一级标题。
   - 摘要说明。
   - 正文段落。
   - 示例标题。
   - 代码块。
   - “尝试一下”按钮。
   - 提示/注意信息块。
   - 扩展阅读。
   - 上一篇/下一篇。

3. 右侧辅助栏
   - 广告位或推荐位。
   - 热门教程。
   - 最新更新。
   - 目录锚点。
   - 工具入口。

### 代码块需求

- 支持 HTML、CSS、JavaScript、Python、SQL、Java、PHP、Go 等语言高亮。
- 代码块右上角支持复制按钮。
- 存在可运行示例时展示“尝试一下”按钮。
- 点击按钮进入在线编辑器，并带入示例代码。

### 用户笔记需求

- 展示该章节用户笔记数量。
- 支持写笔记。
- 支持笔记列表展示：头像、昵称、时间、内容、点赞数。
- 支持登录后点赞、编辑、删除自己的笔记。
- 支持管理员审核和隐藏笔记。

### 教程详情页验收标准

- 页面可准确呈现三栏结构。
- 左侧章节点击后切换章节正文。
- 代码块可复制。
- 示例可跳转在线编辑器。
- 上一篇/下一篇可正常切换。

## 8.3 在线编辑器页面

### 页面目标

让用户在线修改示例代码并查看运行结果。

### 页面结构

1. 顶部操作栏
   - 返回教程
   - 示例标题
   - 运行按钮
   - 重置按钮
   - 复制代码
   - 保存/分享（登录后）

2. 左侧代码编辑区
   - 支持语法高亮。
   - 支持行号。
   - 支持自动缩进。
   - 支持 HTML/CSS/JS 单文件或多 Tab。

3. 右侧运行结果区
   - iframe 安全沙箱展示。
   - 支持刷新运行结果。
   - 支持错误提示。

4. 底部提示区
   - 当前语言。
   - 快捷键说明。
   - 运行状态。

### 在线编辑器交互

```mermaid
sequenceDiagram
    participant User as 用户
    participant Editor as 编辑器
    participant Runner as 运行服务
    participant Preview as 预览窗口

    User->>Editor: 修改代码
    User->>Editor: 点击运行
    Editor->>Runner: 提交代码和语言类型
    Runner->>Runner: 安全处理并执行
    Runner->>Preview: 返回运行结果
    Preview->>User: 展示页面或输出
```

### 安全要求

- HTML/JS 示例在 iframe sandbox 中运行。
- 服务端语言示例需要资源隔离、超时限制和禁用危险系统调用。
- 用户代码保存前进行 XSS、脚本注入、敏感内容过滤。
- 分享页需防止恶意脚本外溢。

## 8.4 菜鸟工具页

### 页面目标

聚合常用开发工具，提高用户查阅和处理效率。

### 工具分类

1. 在线实例
   - HTML 实例
   - CSS 实例
   - JavaScript 实例
   - Ajax 实例
   - jQuery 实例
   - XML 实例
   - Java 实例

2. 字符集与格式化
   - HTML 字符集设置
   - HTML ASCII 字符集
   - JS 混淆/加密
   - PNG/JPEG 图片压缩
   - HTML 拾色器
   - JSON 格式化工具
   - 随机数生成器

3. 推荐扩展工具
   - URL 编码/解码
   - Base64 编码/解码
   - 时间戳转换
   - 正则测试
   - Markdown 预览
   - SQL 格式化

### 工具页验收标准

- 工具按分类展示。
- 工具可搜索。
- 每个工具有独立详情页。
- 工具输入和输出区域清晰。

## 8.5 参考手册页

### 页面目标

为开发者提供快速查找型内容。

### 页面结构

- 左侧手册分类。
- 中间条目列表。
- 右侧快速筛选。
- 条目详情页包含：名称、语法、属性、示例、浏览器兼容性、相关条目。

### 首批手册

- HTML 标签列表
- HTML 属性
- HTML 事件
- HTML 颜色名
- HTML 字符集
- CSS 属性
- JavaScript 对象与方法
- HTTP 消息
- HTTP 方法
- PostgreSQL 手册

## 8.6 测验/考试页

### 页面目标

帮助用户验证学习效果。

### 功能需求

- 按技术分类展示测验。
- 支持单选题、多选题、判断题。
- 支持立即判分。
- 支持答案解析。
- 支持错题本。
- 支持历史成绩。
- 支持未登录用户临时答题，登录后同步成绩。

### 测验分类

- HTML 测验
- HTML5 测验
- XHTML 测验
- CSS 测验
- JavaScript 测验
- jQuery 测验
- XML 测验
- ASP 测验
- PHP 测验
- SQL 测验
- Python 测验

## 8.7 菜鸟笔记页

### 页面目标

承载用户发布的技术笔记和经验文章。

### 页面结构

- 顶部导航：笔记首页、Android、ES6、排序算法、Hadoop、Zookeeper、Verilog、编程技术、程序员人生。
- 搜索框。
- 文章列表。
- 分类筛选。
- 热门笔记。
- 最新评论。

### 笔记详情

- 标题
- 作者
- 发布时间
- 分类
- 正文
- 代码块
- 标签
- 点赞
- 收藏
- 评论

## 8.8 搜索页

### 页面目标

帮助用户快速找到教程、手册、工具、笔记和题库。

### 搜索范围

- 教程标题
- 章节标题
- 正文摘要
- 参考手册条目
- 工具名称
- 笔记标题
- 题目内容

### 搜索结果展示

- 结果类型标签。
- 标题。
- 摘要。
- 命中关键词高亮。
- 所属分类。
- 更新时间。

### 搜索筛选

- 全部
- 教程
- 手册
- 工具
- 笔记
- 测验

## 8.9 用户中心

### 页面目标

承载用户个性化学习资产。

### 功能模块

- 登录/注册
- 个人资料
- 我的笔记
- 我的收藏
- 本地书签
- 测验记录
- 错题本
- 在线示例保存
- 消息通知

### 登录方式

- 手机号登录
- 邮箱登录
- 第三方登录（可选）
- 游客模式

## 8.10 运营后台

### 页面目标

支持平台内容持续运营和管理。

### 后台模块

- 教程管理
- 章节管理
- 示例代码管理
- 分类管理
- 参考手册管理
- 工具管理
- 题库管理
- 用户笔记审核
- 评论管理
- 广告位管理
- 友情链接管理
- SEO 管理
- 站点配置
- 数据统计

## 9. 内容模型

## 9.1 教程 Tutorial

| 字段 | 类型 | 说明 |
|---|---|---|
| id | string | 教程 ID |
| title | string | 教程标题 |
| slug | string | URL 标识 |
| categoryId | string | 所属分类 |
| description | string | 简短描述 |
| cover | string | 封面图，可选 |
| order | number | 排序 |
| status | enum | draft/published/archived |
| createdAt | datetime | 创建时间 |
| updatedAt | datetime | 更新时间 |

## 9.2 章节 Chapter

| 字段 | 类型 | 说明 |
|---|---|---|
| id | string | 章节 ID |
| tutorialId | string | 所属教程 |
| parentId | string | 父章节，可选 |
| title | string | 章节标题 |
| slug | string | URL 标识 |
| summary | string | 摘要 |
| content | markdown/html | 正文 |
| order | number | 排序 |
| prevId | string | 上一章 |
| nextId | string | 下一章 |
| status | enum | draft/published/archived |

## 9.3 示例 Example

| 字段 | 类型 | 说明 |
|---|---|---|
| id | string | 示例 ID |
| chapterId | string | 所属章节 |
| title | string | 示例标题 |
| language | string | 语言 |
| code | text | 示例代码 |
| runnable | boolean | 是否可运行 |
| runtime | string | 运行环境 |

## 9.4 用户笔记 Note

| 字段 | 类型 | 说明 |
|---|---|---|
| id | string | 笔记 ID |
| userId | string | 作者 |
| chapterId | string | 所属章节 |
| content | markdown | 内容 |
| likeCount | number | 点赞数 |
| status | enum | pending/approved/rejected/hidden |
| createdAt | datetime | 创建时间 |

## 9.5 题目 Question

| 字段 | 类型 | 说明 |
|---|---|---|
| id | string | 题目 ID |
| quizId | string | 所属测验 |
| type | enum | single/multiple/boolean |
| stem | string | 题干 |
| options | json | 选项 |
| answer | json | 答案 |
| explanation | string | 解析 |
| difficulty | enum | easy/medium/hard |

## 10. 接口草案

## 10.1 教程接口

- `GET /api/categories`：获取教程分类。
- `GET /api/tutorials`：获取教程列表。
- `GET /api/tutorials/{slug}`：获取教程详情。
- `GET /api/tutorials/{slug}/chapters`：获取章节目录。
- `GET /api/chapters/{slug}`：获取章节正文。

## 10.2 示例接口

- `GET /api/examples/{id}`：获取示例代码。
- `POST /api/examples/run`：运行示例代码。
- `POST /api/examples/save`：保存用户示例。
- `GET /api/examples/shared/{shareId}`：获取分享示例。

## 10.3 笔记接口

- `GET /api/chapters/{id}/notes`：获取章节笔记。
- `POST /api/notes`：新增笔记。
- `PUT /api/notes/{id}`：编辑笔记。
- `DELETE /api/notes/{id}`：删除笔记。
- `POST /api/notes/{id}/like`：点赞笔记。

## 10.4 搜索接口

- `GET /api/search?q={keyword}&type={type}`：搜索内容。
- `GET /api/search/suggest?q={keyword}`：搜索建议。

## 10.5 测验接口

- `GET /api/quizzes`：获取测验列表。
- `GET /api/quizzes/{id}`：获取测验详情。
- `POST /api/quizzes/{id}/submit`：提交答案。
- `GET /api/users/me/quiz-records`：获取答题记录。

## 11. 视觉设计规范

## 11.1 整体风格

- 风格：简洁、轻量、学习型、工具型。
- 主色：绿色系，强调学习和成长。
- 辅色：浅灰、深灰、白色。
- 强调色：橙色或蓝色，用于按钮和提示。
- 页面密度：信息密集但分区清晰。

## 11.2 布局规范

- 页面最大宽度：约 1200px。
- 首页教程矩阵：桌面端 3 至 4 列，平板端 2 列，手机端 1 列。
- 教程详情页：桌面三栏，平板双栏，手机单栏。
- 顶部导航固定或半固定，移动端折叠。

## 11.3 组件规范

### 教程卡片

- 标题：突出技术名称。
- 描述：一行到两行。
- 点击区域：整卡可点击。
- Hover：浅色背景或边框高亮。

### 代码块

- 等宽字体。
- 深浅主题可选。
- 行号可选。
- 复制按钮常驻或 hover 展示。
- “尝试一下”按钮位于代码块下方或右上角。

### 提示块

- 注意：黄色背景。
- 提示：蓝色背景。
- 警告：红色浅背景。
- 示例：绿色浅背景。

## 12. 交互规则

## 12.1 导航交互

- 顶部导航 hover 展示二级菜单。
- 移动端点击展开菜单。
- 点击页面空白处关闭菜单。
- 当前栏目高亮。

## 12.2 搜索交互

- 输入时展示搜索建议。
- Enter 跳转搜索结果页。
- 搜索结果关键词高亮。
- 无结果时展示推荐教程和热门工具。

## 12.3 章节目录交互

- 当前章节高亮。
- 滚动正文时可同步高亮锚点。
- 章节目录过长时内部滚动。
- 移动端目录折叠为抽屉。

## 12.4 在线运行交互

- 点击运行后按钮进入 loading 状态。
- 运行成功刷新预览区。
- 运行失败展示错误信息。
- 重置按钮恢复初始代码。
- 离开页面前如有未保存修改，提示用户确认。

## 13. 响应式需求

| 断点 | 布局 |
|---|---|
| >= 1200px | 桌面完整布局，教程页三栏 |
| 992px - 1199px | 主体宽度收缩，右侧栏可缩窄 |
| 768px - 991px | 教程页左侧目录 + 正文，右侧栏下沉 |
| < 768px | 单栏布局，顶部导航折叠，目录抽屉化 |
| < 480px | 卡片单列，按钮全宽，代码块横向滚动 |

## 14. SEO 需求

- 每个教程和章节生成独立静态 URL。
- URL 结构参考：`/{tutorialSlug}/{chapterSlug}.html`。
- 页面包含 title、description、keywords。
- 支持 canonical。
- 生成 sitemap.xml。
- 生成 robots.txt。
- 首页和教程页支持结构化数据。
- 重要教程页服务端渲染或静态生成。

## 15. 性能需求

- 首页首屏 LCP 小于 2.5 秒。
- 首屏 JS 体积控制在 250KB gzip 内。
- 图片懒加载。
- 搜索建议接口响应小于 300ms。
- 教程正文支持 CDN 缓存。
- 代码高亮按需加载语言包。
- 工具页大计算任务放入 Web Worker。

## 16. 安全需求

- 用户输入内容进行 XSS 过滤。
- Markdown 渲染需白名单过滤 HTML。
- 在线编辑器 iframe 使用 sandbox。
- 服务端代码运行隔离容器。
- API 鉴权使用 token/session。
- 管理后台启用权限控制。
- 防止 CSRF、SQL 注入、路径遍历。
- 文件上传限制类型、大小和扫描。

## 17. 可访问性需求

- 颜色对比度符合 WCAG AA。
- 导航和按钮支持键盘访问。
- 图片提供 alt 文案。
- 表单提供 label。
- 代码块复制按钮有 aria-label。
- 移动端点击区域不小于 44px。

## 18. 埋点与数据统计

### 18.1 用户行为埋点

- 首页教程卡片点击。
- 搜索关键词。
- 教程章节浏览。
- 代码示例运行。
- 复制代码。
- 写笔记。
- 点赞笔记。
- 收藏教程。
- 测验开始和提交。
- 工具使用。

### 18.2 运营指标

- DAU / WAU / MAU。
- 教程浏览量。
- 搜索无结果率。
- 示例运行次数。
- 测验完成率。
- 笔记发布量。
- 收藏量。
- 用户留存。

## 19. MVP 范围

### 19.1 MVP 必须包含

- 首页。
- 教程分类矩阵。
- 教程详情页。
- 左侧章节目录。
- 代码块展示。
- 在线编辑器基础版。
- 搜索基础版。
- 工具集合基础页。
- 页脚。
- 移动端适配。

### 19.2 MVP 可暂缓

- 用户登录。
- 用户笔记。
- 测验考试。
- 示例保存分享。
- 运营后台高级权限。
- 错题本。
- 个性化推荐。

## 20. 版本规划

## V1.0 MVP

- 完成首页、教程页、基础搜索、基础工具页。
- 支持静态教程数据。
- 支持 HTML/CSS/JS 示例在线运行。
- 支持响应式布局。

## V1.1 内容与体验增强

- 增加参考手册。
- 增加教程分类页。
- 增加代码复制。
- 增加搜索建议。
- 增加最新更新模块。

## V1.2 用户体系

- 登录/注册。
- 用户笔记。
- 收藏。
- 本地书签。
- 示例保存。

## V1.3 测验与运营后台

- 测验题库。
- 答题记录。
- 错题本。
- 教程后台管理。
- 笔记审核。

## V1.4 高级能力

- 全文搜索引擎。
- 个性化推荐。
- 多语言代码运行。
- 内容审核自动化。
- 数据看板。

## 21. 验收清单

### 首页验收

- 顶部导航完整。
- 分类矩阵完整。
- 快捷入口可点击。
- 最新更新和页脚可展示。
- 移动端布局正常。

### 教程页验收

- 章节目录可切换。
- 正文渲染正常。
- 代码高亮正常。
- 复制按钮可用。
- “尝试一下”可跳转编辑器。
- 上一篇/下一篇可用。

### 编辑器验收

- 能加载示例代码。
- 能编辑代码。
- 能运行并展示结果。
- 能重置示例。
- 错误信息展示清晰。

### 搜索验收

- 能搜索教程标题。
- 能搜索章节标题。
- 能按类型筛选。
- 无结果有兜底推荐。

### 响应式验收

- 1440px、1200px、992px、768px、375px 断点正常。
- 手机端导航可展开收起。
- 手机端无横向滚动。
- 代码块可横向滚动。

## 22. 推荐技术方案

### 22.1 前端

- React / Vue 均可。
- 推荐 Next.js 或 Nuxt，用于 SEO 和静态生成。
- Markdown/MDX 渲染教程正文。
- Monaco Editor 或 CodeMirror 作为在线编辑器。
- Prism.js 或 Shiki 作为代码高亮。

### 22.2 后端

- Node.js + NestJS / Express。
- PostgreSQL 或 MySQL 存储结构化数据。
- Redis 缓存热门教程和搜索建议。
- Elasticsearch / Meilisearch 支持全文搜索。

### 22.3 内容管理

- MVP 可使用本地 Markdown 文件。
- 增强版接入 CMS 或自研后台。
- 教程正文与示例代码分离存储。

### 22.4 部署

- 前端：Vercel、Netlify、Nginx 静态部署均可。
- 后端：Docker 容器化部署。
- 静态资源：CDN。
- 数据库：云数据库或自建 PostgreSQL/MySQL。

## 23. 风险与注意事项

| 风险 | 说明 | 应对 |
|---|---|---|
| 版权风险 | 直接复制原站教程正文可能侵权 | 只复刻结构和体验，正文重新编写 |
| 内容量大 | 教程分类和章节数量多 | MVP 先做核心分类和少量样例 |
| 在线运行安全 | 用户代码可能有恶意行为 | iframe sandbox、容器隔离、超时限制 |
| SEO 要求高 | 教程站依赖搜索流量 | 静态生成、sitemap、结构化数据 |
| 运营成本 | 教程需持续更新 | 后台管理、内容模板、审核流程 |

## 24. 后续开发建议

1. 先搭建首页和教程详情页静态版本。
2. 再设计统一内容数据结构。
3. 使用 3 至 5 个教程样例验证分类、章节、示例、搜索体验。
4. 接入在线编辑器。
5. 最后扩展用户笔记、测验和后台管理。

## 25. 附录：核心页面清单

| 页面 | 路径示例 | 优先级 |
|---|---|---|
| 首页 | `/` | P0 |
| 教程分类页 | `/tutorials` | P0 |
| 教程详情页 | `/html/html-tutorial.html` | P0 |
| 在线编辑器 | `/try/try.php?filename=tryhtml_basic` | P0 |
| 工具首页 | `/tools` | P1 |
| JSON 格式化工具 | `/tools/json-format` | P1 |
| 参考手册首页 | `/references` | P1 |
| HTML 手册 | `/tags` | P1 |
| 测验首页 | `/quiz` | P2 |
| HTML 测验 | `/quiz/html` | P2 |
| 笔记首页 | `/w3cnote` | P2 |
| 搜索页 | `/search?q=html` | P0 |
| 用户中心 | `/user` | P2 |
| 管理后台 | `/admin` | P2 |
