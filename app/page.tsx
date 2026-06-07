import Link from 'next/link';
import { categories } from '@/content/tutorials';
import { getTutorialHref } from '@/lib/urls';

const quickLinks = ['Vue3 教程', 'Vue2 教程', 'Bootstrap5', '机器学习', 'PyTorch', 'TensorFlow', 'NLP', 'AI Agent', 'Ollama'];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-card">
          <div>
            <h1>菜鸟教程</h1>
            <p>面向中文用户的编程学习与技术参考平台，从第一行代码到 AI Agent，通过教程、实例、工具和搜索快速完成学习。</p>
            <div className="quick-links">
              {quickLinks.map((link) => (
                <span className="tag" key={link}>{link}</span>
              ))}
            </div>
          </div>
          <div className="side-card">
            <h2>学习入口</h2>
            <p>从 HTML、CSS、Python 开始，体验教程阅读、代码示例和在线运行。</p>
            <Link className="primary-btn" href="/tutorials/html/html-tutorial">开始学习 HTML</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <div>
              <h2>全部教程</h2>
              <p>按技术方向组织教程卡片，复刻原站高密度入口体验。</p>
            </div>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <article className="category-card" key={category.id}>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <div className="tutorial-list">
                  {category.tutorials.map((tutorial) => (
                    <Link className="tutorial-card" href={getTutorialHref(tutorial.slug)} key={tutorial.slug}>
                      <strong>【学习 {tutorial.title.replace(' 教程', '')}】</strong>
                      <span>{tutorial.description}</span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
