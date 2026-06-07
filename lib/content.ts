import { examples, tutorials } from '@/content/tutorials';

export function getTutorial(slug: string) {
  return tutorials.find((tutorial) => tutorial.slug === slug);
}

export function getChapter(tutorialSlug: string, chapterSlug: string) {
  const tutorial = getTutorial(tutorialSlug);
  const chapter = tutorial?.chapters.find((item) => item.slug === chapterSlug);
  return { tutorial, chapter };
}

export function getAllChapterPaths() {
  return tutorials.flatMap((tutorial) =>
    tutorial.chapters.map((chapter) => ({
      tutorialSlug: tutorial.slug,
      chapterSlug: chapter.slug
    }))
  );
}

export function getPrevNextChapter(tutorialSlug: string, chapterSlug: string) {
  const tutorial = getTutorial(tutorialSlug);
  if (!tutorial) {
    return { prev: undefined, next: undefined };
  }

  const index = tutorial.chapters.findIndex((chapter) => chapter.slug === chapterSlug);
  return {
    prev: index > 0 ? tutorial.chapters[index - 1] : undefined,
    next: index >= 0 && index < tutorial.chapters.length - 1 ? tutorial.chapters[index + 1] : undefined
  };
}

export function getExample(exampleId?: string) {
  return exampleId ? examples[exampleId] : undefined;
}

export function getSearchIndex() {
  return tutorials.flatMap((tutorial) => [
    {
      type: '教程',
      title: tutorial.title,
      summary: tutorial.description,
      url: `/tutorials/${tutorial.slug}/${tutorial.chapters[0]?.slug ?? ''}`,
      category: tutorial.category
    },
    ...tutorial.chapters.map((chapter) => ({
      type: '章节',
      title: chapter.title,
      summary: chapter.summary,
      url: `/tutorials/${tutorial.slug}/${chapter.slug}`,
      category: tutorial.title
    }))
  ]);
}
