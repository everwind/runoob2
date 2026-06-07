import { TryEditor } from '@/components/TryEditor';
import { examples } from '@/content/tutorials';

type TryPageProps = {
  searchParams: Promise<{ filename?: string }>;
};

export const metadata = {
  title: '在线编辑器 - 菜鸟教程复刻 MVP',
  description: '在线编辑并运行 HTML、CSS、JavaScript 示例。'
};

export default async function TryPage({ searchParams }: TryPageProps) {
  const { filename = 'tryhtml_basic' } = await searchParams;
  const example = examples[filename] ?? examples.tryhtml_basic;

  return (
    <main className="container editor-page">
      <TryEditor title={example.title} initialHtml={example.html} initialCss={example.css} initialJs={example.js} />
    </main>
  );
}
