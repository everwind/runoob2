import Link from 'next/link';
import { categories } from '@/content/tutorials';
import { getTutorialHref } from '@/lib/urls';

export const metadata = {
  title: '全部教程 - 菜鸟教程复刻 MVP',
  description: '按技术方向浏览全部教程。'
};

export default function TutorialsPage() {
  return (
    <main className="container section">
      <div className="section-title">
        <div>
          <h1>全部教程</h1>
          <p>覆盖前端、后端、数据库、AI、Python 和工程化。</p>
        </div>
      </div>
      <div className="category-grid">
        {categories.map((category) => (
          <article className="category-card" key={category.id}>
            <h2>{category.title}</h2>
            <p>{category.description}</p>
            <div className="tutorial-list">
              {category.tutorials.map((tutorial) => (
                <Link className="tutorial-card" key={tutorial.slug} href={getTutorialHref(tutorial.slug)}>
                  <strong>{tutorial.title}</strong>
                  <span>{tutorial.description}</span>
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
