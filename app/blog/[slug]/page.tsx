import type { Metadata } from 'next'
import { getBlogPost } from '@/lib/blog-edits'
import ArticlePage from '../../site3/blog/[slug]/page'
export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
 const { slug } = await params
 const post = await getBlogPost(slug)
 if (!post) return { title: 'Artigo não encontrado | Bawerk Solutions', robots: { index: false, follow: false } }
 const url = 'https://bawerk.solutions/blog/' + encodeURIComponent(slug)
 return {
  title: post.title,
  description: post.summary,
  alternates: { canonical: url },
  openGraph: { type: 'article', locale: 'pt_BR', siteName: 'Bawerk Solutions', title: post.title, description: post.summary, url, publishedTime: post.publishedAt },
  twitter: { card: 'summary', title: post.title, description: post.summary },
 }
}
export default ArticlePage
