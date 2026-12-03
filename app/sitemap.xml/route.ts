import { getPublishedPosts } from '../site3/blog-data'
export const dynamic = 'force-dynamic'
const base = 'https://bawerk.solutions'
export async function GET() {
 const pages = ['/', '/servicos', '/softwares', '/aplicativos', '/projetos', '/metodo', '/sobre', '/contato', '/blog', '/apis']
 const urls = [...new Set([...pages.map(path => base + path), ...getPublishedPosts().map(post => base + '/blog/' + encodeURIComponent(post.slug))])]
 const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(url => '<url><loc>' + url.replace(/&/g, '&amp;') + '</loc></url>').join('\n') + '\n</urlset>'
 return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=300' } })
}
