import type { MetadataRoute } from 'next'
import { getPublishedPosts } from './site3/blog-data'

export const dynamic = 'force-dynamic'
const base = 'https://bawerk.solutions'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/servicos', '/softwares', '/aplicativos', '/projetos', '/metodo', '/sobre', '/contato', '/blog']
  const urls = [...pages.map(path => `${base}${path || '/'}`), ...getPublishedPosts().map(post => `${base}/blog/${encodeURIComponent(post.slug)}`)]
  return [...new Set(urls)].map(url => ({ url }))
}
