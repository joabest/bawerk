import { december15Articles } from './blog-december-15-2026'
import { december12Articles } from './blog-december-12-2026'
import { december11Articles } from './blog-december-11-2026'
import { december10Articles } from './blog-december-10-2026'
import { december09Articles } from './blog-december-09-2026'
import { december08Articles } from './blog-december-08-2026'
import { engineeringArticles } from './blog-engineering'
import { intelligenceArticles } from './blog-intelligence'
import { growthArticles } from './blog-growth'
import { newArticles } from './blog-new-2026-11'
import { decemberArticles } from './blog-december-2026'
import { december07Articles } from './blog-december-07-2026'

export type BlogCategory = 'IA' | 'SOFTWARE' | 'APLICATIVOS' | 'CRM' | 'DESIGN' | 'MARKETING' | 'INSIGHTS'
export type BlogSection = { heading: string; paragraphs: string[] }
export type BlogPost = {
 slug: string
 title: string
 category: BlogCategory
 summary: string
 theme: string
 symbol: string
 readMinutes: number
 publishedAt: string
 body: BlogSection[]
}

// Curated editorial collection: practical, original guides to Bawerk's capabilities.
// Individual posts live in category-specific modules for simpler reviews and maintenance.
// The November 12 archive dates are sourced from its registration commit (7008c3a).
// Keep the newest version of each canonical slug; older source content remains in Git.
export const sortBlogPosts = (items: readonly BlogPost[]): BlogPost[] => {
 const sorted = items.filter(item => Number.isFinite(Date.parse(item.publishedAt)))
  .slice().sort((a,b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || a.slug.localeCompare(b.slug))
 const seen = new Set<string>()
 return sorted.filter(item => {
  if (seen.has(item.slug)) return false
  seen.add(item.slug)
  return true
 })
}
export const posts: BlogPost[] = sortBlogPosts([...december15Articles, ...december12Articles, ...december11Articles, ...december10Articles, ...december09Articles, ...december08Articles, ...december07Articles, ...decemberArticles, ...newArticles, ...engineeringArticles, ...intelligenceArticles, ...growthArticles])
export const formatBlogDate = (publishedAt: string) => new Intl.DateTimeFormat('pt-BR', {
 day:'2-digit', month:'2-digit', year:'numeric', timeZone:'America/Sao_Paulo'
}).format(new Date(publishedAt))
export const categories = ['TODOS','IA','SOFTWARE','APLICATIVOS','CRM','DESIGN','MARKETING','INSIGHTS'] as const
export const isBlogPostPublished = (post: BlogPost, now = Date.now()) => Number.isFinite(Date.parse(post.publishedAt)) && Date.parse(post.publishedAt) <= now
export const getPublishedPosts = (now = Date.now()) => posts.filter(post => isBlogPostPublished(post, now))
export const getPost = (slug: string) => getPublishedPosts().find(post => post.slug === slug)
export const getRelated = (post: BlogPost, count = 3) => [
 ...getPublishedPosts().filter(item => item.slug !== post.slug && item.category === post.category),
 ...getPublishedPosts().filter(item => item.slug !== post.slug && item.category !== post.category)
].slice(0, count)

export const getWordCount = (post: BlogPost) => post.body.reduce((n, section) => n + section.paragraphs.join(' ').split(' ').filter(Boolean).length, 0)
export const getReadingTime = (post: BlogPost) => Math.max(2, Math.ceil(getWordCount(post) / 175))
