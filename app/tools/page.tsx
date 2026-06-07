import { tools } from '@/content/tools';

export const metadata = {
  title: '菜鸟工具 - 菜鸟教程复刻 MVP',
  description: '聚合 JSON 格式化、拾色器、随机数等常用开发工具。'
};

export default function ToolsPage() {
  return (
    <main className="container section">
      <div className="section-title">
        <div>
          <h1>菜鸟工具</h1>
          <p>静态站 MVP 提供工具入口和 JSON 格式化工具雏形。</p>
        </div>
      </div>
      <div className="tool-grid">
        {tools.map((tool) => (
          <article className="tool-card" key={tool.slug}>
            <small className="tag">{tool.category}</small>
            <h2>{tool.title}</h2>
            <p>{tool.description}</p>
          </article>
        ))}
      </div>
      <section className="content-card tool-panel">
        <h2>JSON 格式化工具</h2>
        <p>输入 JSON 文本后，可在后续增强版本中完成格式化、压缩和校验。MVP 阶段先完成页面与输入输出结构。</p>
        <textarea defaultValue={'{"site":"runoob clone","mvp":true}'} />
        <button type="button">格式化 JSON</button>
      </section>
    </main>
  );
}
