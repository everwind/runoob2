import Link from 'next/link';
import { searchContent } from '@/lib/search';

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export const metadata = {
  title: '站内搜索 - 菜鸟教程复刻 MVP',
  description: '搜索教程、章节、工具和参考内容。'
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = '' } = await searchParams;
  const results = searchContent(q);

  return (
    <main className="container section">
      <h1>站内搜索</h1>
      <form className="search-form" action="/search">
        <input name="q" defaultValue={q} placeholder="输入 HTML、CSS、Python 等关键词" />
        <button type="submit">搜索</button>
      </form>
      <div className="search-results">
        {q && results.length === 0 ? <p className="side-card">没有找到相关结果，可以尝试搜索 HTML、CSS 或 Python。</p> : null}
        {results.map((item) => (
          <Link className="search-result" href={item.url} key={`${item.type}-${item.url}`}>
            <small>{item.type} · {item.category}</small>
            <h2>{item.title}</h2>
            <p>{item.summary}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
