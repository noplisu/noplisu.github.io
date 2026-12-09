import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface ArticleMetadata {
  title: string;
  description: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  category: 'technical' | 'tutorial' | 'case-study' | 'opinion';
  featured: boolean;
  readingTime: number;
  slug: string;
  image?: string;
  series?: string;
  seriesPart?: number;
  repo?: string;
}

export interface Article extends ArticleMetadata {
  content: string;
}

const articlesDirectory = path.join(process.cwd(), 'src/content/articles');

export function getAllArticles(): Article[] {
  try {
    const fileNames = fs.readdirSync(articlesDirectory);
    const articles = fileNames
      .filter(name => name.endsWith('.md'))
      .map(name => {
        const fullPath = path.join(articlesDirectory, name);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data, content } = matter(fileContents);
        
        return {
          ...data as ArticleMetadata,
          content,
        } as Article;
      })
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

    return articles;
  } catch (error) {
    console.error('Error reading articles:', error);
    return [];
  }
}

export function getArticleBySlug(slug: string): Article | null {
  try {
    const fullPath = path.join(articlesDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    
    return {
      ...data as ArticleMetadata,
      content,
    } as Article;
  } catch (error) {
    console.error(`Error reading article ${slug}:`, error);
    return null;
  }
}

export interface SeriesContext {
  title: string;
  part: number;
  total: number;
  prev: Article | null;
  next: Article | null;
}

export function getSeriesContext(article: Article): SeriesContext | null {
  if (!article.series) return null;

  const parts = getAllArticles()
    .filter((a) => a.series === article.series)
    .sort((a, b) => (a.seriesPart ?? 0) - (b.seriesPart ?? 0));
  const index = parts.findIndex((a) => a.slug === article.slug);
  if (index === -1) return null;

  return {
    title: article.series,
    part: index + 1,
    total: parts.length,
    prev: parts[index - 1] ?? null,
    next: parts[index + 1] ?? null,
  };
}

export function getFeaturedArticles(): Article[] {
  return getAllArticles().filter(article => article.featured);
}
