export type Chapter = {
  slug: string;
  title: string;
  summary: string;
  content: string;
  exampleId?: string;
};

export type Tutorial = {
  slug: string;
  title: string;
  description: string;
  category: string;
  chapters: Chapter[];
};

export type Category = {
  id: string;
  title: string;
  description: string;
  tutorials: Array<Pick<Tutorial, 'slug' | 'title' | 'description'>>;
};

export const tutorials: Tutorial[] = [
  {
    slug: 'html',
    title: 'HTML 教程',
    description: 'HTML 是网页的标准标记语言，用于描述页面结构和内容。',
    category: '前端开发',
    chapters: [
      {
        slug: 'html-tutorial',
        title: 'HTML 简介',
        summary: '了解 HTML 的用途、基本结构和第一个页面。',
        exampleId: 'tryhtml_basic',
        content: `HTML 是用于创建网页的标记语言。它通过标签描述标题、段落、链接、图片和表格等页面内容。\n\n学习 HTML 的第一步是理解文档结构：声明文档类型、定义 html 根元素、在 head 中描述页面信息，并在 body 中放置可见内容。\n\n下面的例子展示了一个最小 HTML 页面，你可以点击“尝试一下”进入在线编辑器修改并运行。`
      },
      {
        slug: 'html-elements',
        title: 'HTML 元素',
        summary: '认识开始标签、结束标签和元素嵌套规则。',
        exampleId: 'tryhtml_elements',
        content: `HTML 元素通常由开始标签、内容和结束标签组成。浏览器会根据元素语义渲染不同的结构。\n\n常见元素包括 h1 到 h6 标题、p 段落、a 链接、img 图片和 ul 列表。编写页面时应保持结构清晰，并避免错误嵌套。`
      },
      {
        slug: 'html-links',
        title: 'HTML 链接',
        summary: '使用 a 标签创建页面跳转和外部链接。',
        exampleId: 'tryhtml_links',
        content: `链接是网页之间建立联系的核心能力。HTML 使用 a 元素创建链接，并通过 href 属性指定目标地址。\n\n链接可以跳转到站内页面、外部网站、邮件地址或页面锚点。为了提升可访问性，链接文本应清晰描述目标内容。`
      }
    ]
  },
  {
    slug: 'css',
    title: 'CSS 教程',
    description: 'CSS 用于控制网页颜色、字体、间距和布局。',
    category: '前端开发',
    chapters: [
      {
        slug: 'css-tutorial',
        title: 'CSS 简介',
        summary: '了解 CSS 的作用和基本写法。',
        exampleId: 'trycss_basic',
        content: `CSS 是层叠样式表，用于控制 HTML 页面外观。通过选择器定位元素，再声明颜色、字体、边距和布局等样式。\n\nCSS 可以写在行内、style 标签或独立样式文件中。实际项目中推荐使用独立样式文件维护页面样式。`
      },
      {
        slug: 'css-selectors',
        title: 'CSS 选择器',
        summary: '通过标签、类名、ID 和组合选择器定位元素。',
        exampleId: 'trycss_selectors',
        content: `选择器决定样式应用到哪些元素。常见选择器包括标签选择器、类选择器、ID 选择器、后代选择器和伪类选择器。\n\n掌握选择器优先级有助于排查样式覆盖问题。`
      },
      {
        slug: 'css-layout',
        title: 'CSS 布局',
        summary: '使用盒模型、Flex 和 Grid 构建页面结构。',
        exampleId: 'trycss_layout',
        content: `页面布局通常依赖盒模型、Flexbox 和 Grid。Flex 适合一维排列，Grid 适合二维网格。\n\n响应式页面需要结合媒体查询，在不同屏幕宽度下调整列数、间距和导航方式。`
      }
    ]
  },
  {
    slug: 'python3',
    title: 'Python3 教程',
    description: 'Python3 是主流脚本语言，适合数据科学、自动化和 Web 开发。',
    category: 'Python / 数据科学',
    chapters: [
      {
        slug: 'python3-tutorial',
        title: 'Python3 简介',
        summary: '了解 Python 的特点、应用场景和基础语法。',
        content: `Python 是一种语法简洁、生态丰富的编程语言。它常用于 Web 开发、数据分析、人工智能、自动化脚本和教学。\n\nPython 代码强调可读性，适合初学者建立编程思维。`
      },
      {
        slug: 'python3-basic-syntax',
        title: 'Python3 基础语法',
        summary: '学习变量、缩进、字符串和基础输出。',
        content: `Python 使用缩进表示代码块。变量无需显式声明类型，解释器会根据赋值自动推断。\n\n基础语法包括变量、数字、字符串、条件判断、循环和函数。`
      },
      {
        slug: 'python3-data-types',
        title: 'Python3 数据类型',
        summary: '认识数字、字符串、列表、元组、字典和集合。',
        content: `Python 内置多种数据类型，包括数字、字符串、列表、元组、字典和集合。\n\n不同数据类型适合不同场景，列表适合有序集合，字典适合键值映射。`
      }
    ]
  }
];

const tutorialCards = tutorials.map(({ slug, title, description }) => ({ slug, title, description }));

export const categories: Category[] = [
  {
    id: 'python-data',
    title: 'Python / 数据科学',
    description: 'Python、数据分析、机器学习与科学计算。',
    tutorials: tutorialCards.filter((item) => item.slug === 'python3').concat([
      { slug: 'numpy', title: 'NumPy 教程', description: 'Python 科学计算核心库。' },
      { slug: 'pandas', title: 'Pandas 教程', description: 'Python 数据分析核心库。' },
      { slug: 'matplotlib', title: 'Matplotlib 教程', description: 'Python 数据可视化绘图库。' }
    ])
  },
  {
    id: 'ai-dev',
    title: 'AI / 智能开发',
    description: 'AI Agent、机器学习、深度学习和智能工具。',
    tutorials: [
      { slug: 'ai-agent', title: 'AI Agent', description: '让模型按步骤完成动作的智能体。' },
      { slug: 'skills', title: 'Skills', description: '让智能体具备特定能力与工作流。' },
      { slug: 'ollama', title: 'Ollama 教程', description: '本地大语言模型运行框架。' },
      { slug: 'pytorch', title: 'PyTorch 教程', description: '开源深度学习框架。' }
    ]
  },
  {
    id: 'frontend',
    title: '前端开发',
    description: 'HTML、CSS、JavaScript 和现代前端框架。',
    tutorials: tutorialCards.filter((item) => ['html', 'css'].includes(item.slug)).concat([
      { slug: 'javascript', title: 'JavaScript 教程', description: 'Web 核心编程语言。' },
      { slug: 'typescript', title: 'TypeScript 教程', description: 'JavaScript 的类型超集。' },
      { slug: 'vue3', title: 'Vue3 教程', description: '新一代 Vue 前端框架。' },
      { slug: 'react', title: 'React 教程', description: '用于构建 UI 的 JavaScript 库。' }
    ])
  },
  {
    id: 'backend',
    title: '后端开发',
    description: '服务端语言、API、容器和服务器系统。',
    tutorials: [
      { slug: 'nodejs', title: 'Node.js 教程', description: '服务端 JavaScript 运行环境。' },
      { slug: 'php', title: 'PHP 教程', description: '经典 Web 服务端语言。' },
      { slug: 'java', title: 'Java 教程', description: '企业级开发主流语言。' },
      { slug: 'go', title: 'Go 教程', description: '现代高性能服务端语言。' }
    ]
  },
  {
    id: 'database',
    title: '数据库',
    description: '关系型数据库、文档数据库和缓存系统。',
    tutorials: [
      { slug: 'sql', title: 'SQL 教程', description: '结构化查询语言。' },
      { slug: 'mysql', title: 'MySQL 教程', description: '流行关系型数据库。' },
      { slug: 'postgresql', title: 'PostgreSQL 教程', description: '强大的开源关系型数据库。' },
      { slug: 'redis', title: 'Redis 教程', description: '高性能键值缓存系统。' }
    ]
  },
  {
    id: 'devops',
    title: 'DevOps / 工程化',
    description: '版本控制、构建工具、编辑器和工程实践。',
    tutorials: [
      { slug: 'git', title: 'Git 教程', description: '分布式版本控制系统。' },
      { slug: 'docker', title: 'Docker 教程', description: '容器化应用部署平台。' },
      { slug: 'vscode', title: 'VS Code 教程', description: '现代代码编辑器。' },
      { slug: 'markdown', title: 'Markdown 教程', description: '轻量级标记语言。' }
    ]
  }
];

export const examples: Record<string, { title: string; html: string; css: string; js: string }> = {
  tryhtml_basic: {
    title: 'HTML 基础实例',
    html: '<h1>我的第一个标题</h1>\n<p>我的第一个段落。</p>',
    css: 'body { font-family: Arial, sans-serif; padding: 24px; }\nh1 { color: #2f9b5f; }',
    js: ''
  },
  tryhtml_elements: {
    title: 'HTML 元素实例',
    html: '<h2>常见元素</h2>\n<ul>\n  <li>标题</li>\n  <li>段落</li>\n  <li>列表</li>\n</ul>',
    css: 'body { font-family: Arial, sans-serif; padding: 24px; }\nli { margin: 8px 0; }',
    js: ''
  },
  tryhtml_links: {
    title: 'HTML 链接实例',
    html: '<a href="https://www.example.com" target="_blank">打开示例网站</a>',
    css: 'a { color: #198754; font-size: 20px; }',
    js: ''
  },
  trycss_basic: {
    title: 'CSS 基础实例',
    html: '<h1>CSS 示例</h1>\n<p class="lead">样式让页面更美观。</p>',
    css: 'body { padding: 24px; background: #f6fff9; }\nh1 { color: #198754; }\n.lead { font-size: 18px; }',
    js: ''
  },
  trycss_selectors: {
    title: 'CSS 选择器实例',
    html: '<p>普通段落</p>\n<p class="highlight">高亮段落</p>',
    css: 'p { color: #444; }\n.highlight { color: #198754; font-weight: bold; }',
    js: ''
  },
  trycss_layout: {
    title: 'CSS 布局实例',
    html: '<div class="grid"><span>HTML</span><span>CSS</span><span>JS</span></div>',
    css: '.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\nspan { background: #e8f5ee; padding: 24px; text-align: center; border-radius: 8px; }',
    js: ''
  }
};
