import { useQuery } from "@tanstack/react-query";
import { fetchChapter } from "@/services/bibleApi";
import { getChapter } from "@/data/chapters";

interface ChapterData {
  book: string;
  chapter: number;
  title?: string;
  verses: Array<{ number: number; text: string }>;
}

/**
 * Hook to fetch Bible chapter data
 * First tries local static data, then falls back to API
 */
export function useBibleChapter(bookId: string | undefined, chapter: number) {
  return useQuery<ChapterData | null>({
    queryKey: ["bible-chapter", bookId, chapter],
    queryFn: async () => {
      if (!bookId) return null;

      // First, try to get from local static data
      const localData = getChapter(bookId, chapter);
      if (localData) {
        return localData;
      }

      // Fallback to API
      const apiData = await fetchChapter(bookId, chapter);
      if (apiData) {
        return {
          book: apiData.book,
          chapter: apiData.chapter,
          verses: apiData.verses,
        };
      }

      return null;
    },
    enabled: !!bookId,
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 24, // 24 hours (formerly cacheTime)
    retry: 2,
  });
}
