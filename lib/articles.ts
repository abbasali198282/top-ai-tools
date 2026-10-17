import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';

const articlesDirectory = path.join(process.cwd(), 'content/articles');

export interface ArticleMetadata {
  slug: string;
  title: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  excerpt: string;
}

export interface Article extends ArticleMetadata {
  contentHtml: string;
}

// Get all articles sorted by date (for the /articles hub page)
export function getAllArticles(): ArticleMetadata[] {
  if (!fs.existsSync(articlesDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(articlesDirectory);
  const allArticles = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(articlesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || 'Untitled Article',
        date: data.date || '2026-10-17',
        author: data.author || 'Top AI Tools Editorial Desk',
        category: data.category || 'Benchmarking',
        readTime: data.readTime || '5 min read',
        excerpt: data.excerpt || '',
      };
    });

  return allArticles.sort((a, b) => (a.date < b.date ? 1 : -1));
}

// Get a single article by its slug and parse its markdown body to HTML
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const fullPath = path.join(articlesDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const contentHtml = await marked.parse(content);

  return {
    slug,
    title: data.title || 'Untitled Article',
    date: data.date || '2026-10-17',
    author: data.author || 'Top AI Tools Editorial Desk',
    category: data.category || 'Benchmarking',
    readTime: data.readTime || '5 min read',
    excerpt: data.excerpt || '',
    contentHtml,
  };
}