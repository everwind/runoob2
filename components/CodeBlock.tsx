import Link from 'next/link';
import { CopyButton } from '@/components/CopyButton';

type CodeBlockProps = {
  code: string;
  title?: string;
  exampleId?: string;
};

export function CodeBlock({ code, title = '实例', exampleId }: CodeBlockProps) {
  return (
    <div className="code-card">
      <div className="code-toolbar">
        <span>{title}</span>
        <div className="code-actions">
          {exampleId ? <Link href={`/try?filename=${exampleId}`}>尝试一下 »</Link> : null}
          <CopyButton text={code} />
        </div>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
