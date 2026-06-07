'use client';

import { useMemo, useState } from 'react';

type TryEditorProps = {
  title: string;
  initialHtml: string;
  initialCss: string;
  initialJs: string;
};

function buildSrcDoc(html: string, css: string, js: string) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}<script>${js}</script></body></html>`;
}

export function TryEditor({ title, initialHtml, initialCss, initialJs }: TryEditorProps) {
  const [html, setHtml] = useState(initialHtml);
  const [css, setCss] = useState(initialCss);
  const [js, setJs] = useState(initialJs);
  const [version, setVersion] = useState(0);
  const srcDoc = useMemo(() => buildSrcDoc(html, css, js), [html, css, js, version]);

  function reset() {
    setHtml(initialHtml);
    setCss(initialCss);
    setJs(initialJs);
    setVersion((current) => current + 1);
  }

  return (
    <>
      <div className="editor-toolbar">
        <div>
          <p className="tag">HTML/CSS/JS 在线工具</p>
          <h1>{title}</h1>
        </div>
        <div className="code-actions">
          <button type="button" onClick={() => setVersion((current) => current + 1)}>运行</button>
          <button type="button" onClick={reset}>重置</button>
        </div>
      </div>
      <div className="editor-grid">
        <section className="editor-tabs">
          <label>
            HTML
            <textarea value={html} onChange={(event) => setHtml(event.target.value)} spellCheck={false} />
          </label>
          <label>
            CSS
            <textarea value={css} onChange={(event) => setCss(event.target.value)} spellCheck={false} />
          </label>
          <label>
            JavaScript
            <textarea value={js} onChange={(event) => setJs(event.target.value)} spellCheck={false} />
          </label>
        </section>
        <iframe key={version} className="preview-frame" title="运行结果" sandbox="allow-scripts" srcDoc={srcDoc} />
      </div>
    </>
  );
}
