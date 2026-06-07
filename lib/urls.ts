import { tutorials } from '@/content/tutorials';

export function getTutorialHref(slug: string) {
  const tutorial = tutorials.find((item) => item.slug === slug);
  if (!tutorial) {
    return '/tutorials';
  }

  const firstChapter = tutorial.chapters[0];
  return firstChapter ? `/tutorials/${tutorial.slug}/${firstChapter.slug}` : '/tutorials';
}
