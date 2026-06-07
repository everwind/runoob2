import { getSearchIndex } from '@/lib/content';

export function searchContent(query: string) {
  const keyword = query.trim().toLowerCase();
  if (!keyword) {
    return [];
  }

  return getSearchIndex().filter((item) => {
    const haystack = `${item.title} ${item.summary} ${item.category}`.toLowerCase();
    return haystack.includes(keyword);
  });
}
