import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CodeBlock } from '@/components/CodeBlock';
import { getAllChapterPaths, getChapter, getExample, getPrevNextChapter } from '@/lib/content';

type TutorialPageProps = {
  params: Promise<{ tutorialSlug: string; chapterSlug: string }>;
};

export function generateStaticParams() {
  return getAllChapterPaths();
}

export async function generateMetadata({ params }: TutorialPageProps) {
  const { tutorialSlug, chapterSlug } = await params;
  const { tutorial, chapter } = getChapter(tutorialSlug, chapterSlug);
  return {
    title: chapter && tutorial ? `${chapter.title} - ${tutorial.title}` : '教程',
    description: chapter?.summary ?? tutorial?.description
  };
}

export default async function TutorialPage({ params }: TutorialPageProps) {
  const { tutorialSlug, chapterSlug } = await params;
  const { tutorial, chapter } = getChapter(tutorialSlug, chapterSlug);

  if (!tutorial || !chapter) {
    notFound();
  }

  const example = getExample(chapter.exampleId);
  const { prev, next } = getPrevNextChapter(tutorialSlug, chapterSlug);
  const exampleCode = example ? `<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <title>${example.title}</title>\n  <style>\n${example.css}\n  </style>\n</head>\n<body>\n${example.html}\n  <script>\n${example.js}\n  </script>\n</body>\n</html>` : '';

  return (
    <main className="container tutorial-layout">
      <aside className="sidebar side-card">
        <h2>{tutorial.title}</h2>
        <nav>
          {tutorial.chapters.map((item) => (
            <Link className={item.slug === chapter.slug ? 'active' : ''} href={`/tutorials/${tutorial.slug}/${item.slug}`} key={item.slug}>
              {item.title}
            </Link>
          ))}
        </nav>
      </aside>

      <article className="content-card">
        <p className="tag">{tutorial.category}</p>
        <h1>{chapter.title}</h1>
        <p>{chapter.summary}</p>
        {chapter.content.split('\n\n').map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {example ? <CodeBlock code={exampleCode} title={example.title} exampleId={chapter.exampleId} /> : null}
        <section className="side-card">
          <h2>用户笔记</h2>
          <p>静态站 MVP 阶段展示笔记入口，登录、发布和审核能力将在用户体系阶段实现。</p>
        </section>
        <nav className="chapter-nav">
          {prev ? <Link href={`/tutorials/${tutorial.slug}/${prev.slug}`}>« {prev.title}</Link> : <span />}
          {next ? <Link href={`/tutorials/${tutorial.slug}/${next.slug}`}>{next.title} »</Link> : <span />}
        </nav>
      </article>

      <aside className="right-rail">
        <section className="side-card">
          <h3>热门教程</h3>
          <p>HTML 教程</p>
          <p>CSS 教程</p>
          <p>Python3 教程</p>
        </section>
        <section className="side-card">
          <h3>在线工具</h3>
          <Link href="/tools">JSON 格式化、拾色器、随机数生成器</Link>
        </section>
      </aside>
    </main>
  );
}
