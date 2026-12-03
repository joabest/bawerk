import type { MetadataRoute } from 'next'
import { getAllBlogPosts } from '@/lib/blog-edits'
import { getPublishedPosts } from './site3/blog-data'
export const dynamic = 'force-dynamic'
const base = 'https://bawerk.solutions'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 const pages = ['', '/servicos', '/softwares', '/aplicativos', '/projetos', '/metodo', '/sobre', '/contato', '/blog', '/apis']
 const articles = await getAllBlogPosts().catch(() => getPublishedPosts())
 return [...new Set([...pages.map(path => base + (path || '/')), ...articles.map(post => base + '/blog/' + encodeURIComponent(post.slug))])].map(url => ({ url }))
}
