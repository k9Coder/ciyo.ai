import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { getPost, getAllPosts } from '@/lib/posts'
import { format } from 'date-fns'
import type { Metadata } from 'next'
import { primaryCta } from '@/lib/cta'
import { buildSocialMetadata } from '@/lib/metadata'

export function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `https://mykka.ai/blog/${post.slug}` },
    ...buildSocialMetadata({
      title: post.title,
      description: post.description,
      path: `/blog/${post.slug}`,
      type: 'article',
    }),
  }
}

function renderInline(text: string): ReactNode {
  const parts: ReactNode[] = []
  const regex = /\*\*(.*?)\*\*|\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index))
    if (match[1] !== undefined) {
      parts.push(<strong key={match.index} className="font-semibold text-ink">{match[1]}</strong>)
    } else if (match[2] !== undefined) {
      const external = match[3].startsWith('http')
      parts.push(
        <Link key={match.index} href={match[3]}
          className="text-brand underline underline-offset-2 hover:text-ink"
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {match[2]}
        </Link>
      )
    } else if (match[4] !== undefined) {
      parts.push(
        <code key={match.index} className="rounded bg-fill px-1.5 py-0.5 font-mono text-[12px] text-ink">
          {match[4]}
        </code>
      )
    }
    lastIndex = regex.lastIndex
  }

  if (lastIndex < text.length) parts.push(text.slice(lastIndex))
  return parts.length === 1 && typeof parts[0] === 'string' ? parts[0] : <>{parts}</>
}

function parseCells(row: string): string[] {
  return row.split('|').filter((_, i, a) => i > 0 && i < a.length - 1).map(c => c.trim())
}

function renderBlock(block: string, i: number): ReactNode {
  const lines = block.split('\n')

  if (block.startsWith('## '))
    return <h2 key={i} className="mt-10 mb-4 text-xl font-bold text-ink">{renderInline(block.slice(3))}</h2>

  if (block.startsWith('### '))
    return <h3 key={i} className="mt-8 mb-3 text-[17px] font-bold text-ink">{renderInline(block.slice(4))}</h3>

  if (block.trim() === '---')
    return <hr key={i} className="my-8 border-line" />

  if (lines.every(l => l.startsWith('> ')))
    return (
      <blockquote key={i} className="my-6 border-l-2 border-brand pl-5 italic text-[14px] text-muted">
        {lines.map((l, j) => <p key={j} className="mb-1 last:mb-0">{renderInline(l.slice(2))}</p>)}
      </blockquote>
    )

  if (lines.every(l => l.startsWith('- ') || l.startsWith('* ')))
    return (
      <ul key={i} className="my-4 ml-5 space-y-1.5 list-disc text-[14px] text-muted">
        {lines.map((l, j) => <li key={j}>{renderInline(l.slice(2))}</li>)}
      </ul>
    )

  if (lines.every(l => /^\d+\.\s/.test(l)))
    return (
      <ol key={i} className="my-4 ml-5 space-y-1.5 list-decimal text-[14px] text-muted">
        {lines.map((l, j) => <li key={j}>{renderInline(l.replace(/^\d+\.\s/, ''))}</li>)}
      </ol>
    )

  if (lines[0]?.startsWith('|') && lines.length >= 2) {
    const dataRows = lines.filter(l => !l.match(/^\|[-|: ]+\|$/))
    const [header, ...body] = dataRows
    return (
      <div key={i} className="my-6 overflow-x-auto rounded-xl border border-line">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-line bg-surface">
              {parseCells(header).map((cell, j) => (
                <th key={j} className="px-4 py-3 text-left font-bold text-ink">{renderInline(cell)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, j) => (
              <tr key={j} className="border-b border-line last:border-0">
                {parseCells(row).map((cell, k) => (
                  <td key={k} className="px-4 py-3 text-muted">{renderInline(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return <p key={i} className="mb-4 leading-relaxed text-muted">{renderInline(block)}</p>
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const author = post.author ?? 'Megan O\'Brien'
  const postUrl = `https://mykka.ai/blog/${post.slug}`
  const cta = primaryCta()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        url: postUrl,
        author: {
          '@type': 'Person',
          name: author,
          jobTitle: 'Content & SEO Writer',
          worksFor: { '@id': 'https://mykka.ai/#org' },
        },
        publisher: {
          '@id': 'https://mykka.ai/#org',
          '@type': 'Organization',
          name: 'mykka.ai',
          logo: { '@type': 'ImageObject', url: 'https://mykka.ai/images/logo.png' },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mykka.ai/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://mykka.ai/blog' },
          { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
        ],
      },
    ],
  }

  return (
    <div className="px-6 py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-2xl">
        <Link href="/blog" className="mb-8 inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-ink">
          ← All posts
        </Link>

        {post.tag && (
          <span className="mb-4 inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand">
            {post.tag}
          </span>
        )}

        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-ink">{post.title}</h1>

        <div className="mb-10 flex items-center gap-3 text-[13px] text-muted">
          <span>{author}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{format(new Date(post.date), 'MMMM d, yyyy')}</time>
        </div>

        <div className="space-y-0">
          {post.content.split('\n\n').map((block, i) => renderBlock(block, i))}
        </div>

        <div className="mt-12 rounded-2xl border border-brand bg-brand-soft p-6">
          <p className="mb-3 text-[15px] font-semibold text-ink">Try Pretzel free — protect your team today</p>
          <Link href={cta.href}
            className="inline-block rounded-xl bg-btn px-6 py-2.5 text-[13px] font-bold text-btn-fg transition hover:opacity-90">
            {cta.label}
          </Link>
        </div>
      </div>
    </div>
  )
}
