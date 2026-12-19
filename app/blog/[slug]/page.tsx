import { db } from '@/lib/db'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import 'highlight.js/styles/github-dark.css'
export const dynamic = 'force-dynamic'
export default async function Post({ params }: any) {
  const { slug } = await params
  const p = await db.post.update({ where: { slug }, data: { views: { increment: 1 } } }).catch(() => null)
  if (!p) notFound()
  return (<main className="mx-auto max-w-3xl px-4 py-10"><a href="/#blog" className="text-indigo-500">← Back</a>
    <h1 className="mt-4 text-4xl font-bold">{p.title}</h1>
    <p className="my-2 text-sm text-slate-500">{p.category} · {Math.max(1, Math.ceil(p.content.split(/\s+/).length / 200))} min read · {p.views} views · {p.createdAt.toDateString()}</p>
    <article className="prose max-w-none"><ReactMarkdown rehypePlugins={[rehypeHighlight]}>{p.content}</ReactMarkdown></article></main>)
}
