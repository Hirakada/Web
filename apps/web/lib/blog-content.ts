export interface BlogHeading {
  id: string;
  title: string;
  level: 2 | 3;
  line: number;
}

function stripInlineMarkdown(value: string) {
  return value
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/\\([\\`*_{}\[\]()#+\-.!])/g, "$1")
    .replace(/[*_~]/g, "")
    .trim();
}

function createHeadingId(title: string, occurrences: Map<string, number>) {
  const baseId =
    title
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, "")
      .trim()
      .replace(/[\s-]+/g, "-") || "section";
  const occurrence = (occurrences.get(baseId) ?? 0) + 1;

  occurrences.set(baseId, occurrence);

  return occurrence === 1 ? baseId : `${baseId}-${occurrence}`;
}

export function extractBlogHeadings(markdown: string): BlogHeading[] {
  const headings: BlogHeading[] = [];
  const occurrences = new Map<string, number>();
  let fence: { marker: string; length: number } | null = null;

  markdown.split(/\r?\n/).forEach((line, index) => {
    const fenceMatch = line.match(/^\s{0,3}(`{3,}|~{3,})/);

    if (fenceMatch) {
      const fenceToken = fenceMatch[1];
      if (!fenceToken) {
        return;
      }

      const marker = fenceToken.charAt(0);
      const length = fenceToken.length;

      if (!fence) {
        fence = { marker, length };
      } else if (fence.marker === marker && length >= fence.length) {
        fence = null;
      }

      return;
    }

    if (fence) {
      return;
    }

    const match = line.match(/^\s{0,3}(#{2,3})[ \t]+(.+?)\s*#*\s*$/);

    if (!match) {
      return;
    }

    const marker = match[1];
    const rawTitle = match[2];
    if (!marker || rawTitle === undefined) {
      return;
    }

    const title = stripInlineMarkdown(rawTitle);

    headings.push({
      id: createHeadingId(title, occurrences),
      title,
      level: marker.length as 2 | 3,
      line: index + 1,
    });
  });

  return headings;
}

export function getReadingMinutes(content: string) {
  const wordCount = content.trim().match(/\S+/g)?.length ?? 0;
  return Math.max(1, Math.ceil(wordCount / 220));
}

export function formatBlogDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}
