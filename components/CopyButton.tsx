'use client';

type CopyButtonProps = {
  text: string;
};

export function CopyButton({ text }: CopyButtonProps) {
  async function handleCopy() {
    await navigator.clipboard.writeText(text);
  }

  return (
    <button type="button" onClick={handleCopy}>
      复制
    </button>
  );
}
