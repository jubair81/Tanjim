'use client'
import { useEffect, useState } from 'react'
const j = (u: string) => fetch(u).then(r => r.json()).catch(() => [])
const Sec = ({ id, t, children }: any) => <section id={id} className="mx-auto max-w-5xl px-4 py-16"><h2 className="mb-6 text-3xl font-bold">{t}</h2>{children}</section>
export default function Home() {
  const [open, setOpen] = useState(false), [dark, setDark] = useState(false)
  const [projects, setP] = useState<any[]>([]), [posts, setPo] = useState<any[]>([]), [skills, setS] = useState<any[]>([]), [tl, setT] = useState<any[]>([]), [repos, setR] = useState<any[]>([])
  const [q, setQ] = useState(''), [tags, setTags] = useState<string[]>([]), [sel, setSel] = useState<any>(null), [msg, setMsg] = useState({ name: '', email: '', body: '' }), [sent, setSent] = useState('')
  const words = ['Network Engineer', 'Routing & Switching Specialist', 'FTTH Specialist']; const [w, setW] = useState(0), [txt, setTxt] = useState(''), [del, setDel] = useState(false)
  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
    j('/api/projects').then(setP); j('/api/posts').then(setPo); j('/api/skills').then(setS); j('/api/timeline').then(x => setT([...x].reverse()))
    fetch('/api/view', { method: 'POST', body: JSON.stringify({ type: 'site' }) })
    const u = process.env.NEXT_PUBLIC_GITHUB_USER; if (u) j(`https://api.github.com/users/${u}/repos?sort=updated&per_page=6`).then(x => Array.isArray(x) && setR(x))
  }, [])
  useEffect(() => { const full = words[w], id = setTimeout(() => { setTxt(full.slice(0, txt.length + (del ? -1 : 1))); if (!del && txt === full) setTimeout(() => setDel(true), 1200); if (del && txt === '') { setDel(false); setW((w + 1) % words.length) } }, del ? 40 : 90); return () => clearTimeout(id) }, [txt, del, w])
  const toggle = () => { const d = !dark; setDark(d); document.documentElement.classList.toggle('dark', d); localStorage.theme = d ? 'dark' : 'light' }
  const allTags = [...new Set(projects.flatMap(p => p.tags))]
  const shown = projects.filter(p => (!q || (p.title + p.summary).toLowerCase().includes(q.toLowerCase())) && tags.every(t => p.tags.includes(t)))
  const links = ['about', 'timeline', 'projects', 'skills', 'blog', 'contact']
  const send = async (e: any) => { e.preventDefault(); const r = await fetch('/api/messages', { method: 'POST', body: JSON.stringify(msg) }); setSent(r.ok ? 'Message sent!' : 'Failed, try again'); if (r.ok) setMsg({ name: '', email: '', body: '' }) }
  return (<>
    <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3"><a href="#" className="font-bold">Portfolio</a>
        <div className="hidden gap-5 md:flex">{links.map(l => <a key={l} href={`#${l}`} className="capitalize hover:text-indigo-500">{l}</a>)}<button onClick={toggle} aria-label="Toggle theme">{dark ? '☀️' : '🌙'}</button></div>
        <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button></div>
      {open && <div className="flex flex-col gap-3 px-4 pb-4 md:hidden">{links.map(l => <a key={l} href={`#${l}`} onClick={() => setOpen(false)} className="capitalize">{l}</a>)}<button onClick={toggle} className="text-left">{dark ? '☀️ Light' : '🌙 Dark'}</button></div>}
    </nav>
    <header id="about" className="mx-auto max-w-5xl px-4 py-24"><p className="text-indigo-500">Hello, I'm</p><h1 className="text-4xl font-bold sm:text-6xl">Md Tanjim Al Jubair</h1>
      <p className="mt-3 h-8 text-xl sm:text-2xl">I'm a {txt}<span className="animate-pulse">|</span></p>
      <div className="mt-6 flex flex-wrap gap-3"><a href="#projects" className="btn">View Projects</a><a href="/resume" className="rounded border border-indigo-600 px-4 py-2">Resume</a></div></header>
    <Sec id="timeline" t="Experience & Education"><div className="space-y-4 border-l-2 border-indigo-500 pl-5">{tl.map(x => <details key={x.id} className="rounded border border-slate-200 p-3 dark:border-slate-800"><summary className="cursor-pointer"><b>{x.title}</b> · {x.org} <span className="text-sm text-slate-500">({x.period}) [{x.kind}]</span></summary><p className="mt-2 whitespace-pre-wrap text-slate-600 dark:text-slate-300">{x.details}</p></details>)}</div></Sec>
    <Sec id="projects" t="Projects">
      <input className="in mb-3" placeholder="Search projects…" value={q} onChange={e => setQ(e.target.value)} />
      <div className="mb-5 flex flex-wrap gap-2">{allTags.map((t: any) => <button key={t} onClick={() => setTags(tags.includes(t) ? tags.filter(x => x !== t) : [...tags, t])} className={`rounded-full border px-3 py-1 text-sm ${tags.includes(t) ? 'bg-indigo-600 text-white' : ''}`}>{t}</button>)}</div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map(p => <button key={p.id} onClick={() => { setSel(p); fetch('/api/view', { method: 'POST', body: JSON.stringify({ type: 'project', id: p.id }) }) }} className="rounded-lg border border-slate-200 p-4 text-left hover:shadow-lg dark:border-slate-800">
        {p.image && <img src={p.image} alt={p.title} className="mb-3 h-36 w-full rounded object-cover" />}<h3 className="font-semibold">{p.title}</h3><p className="text-sm text-slate-500">{p.summary}</p><div className="mt-2 flex flex-wrap gap-1">{p.tags.map((t: string) => <span key={t} className="rounded bg-slate-200 px-2 text-xs dark:bg-slate-800">{t}</span>)}</div></button>)}{!shown.length && <p>No projects found.</p>}</div>
      {repos.length > 0 && <><h3 className="mb-3 mt-10 text-xl font-semibold">Latest on GitHub</h3><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{repos.map(r => <a key={r.id} href={r.html_url} target="_blank" className="rounded border border-slate-200 p-3 dark:border-slate-800"><b>{r.name}</b><p className="text-sm text-slate-500">{r.description}</p><span className="text-xs">⭐ {r.stargazers_count} · {r.language}</span></a>)}</div></>}
    </Sec>
    {sel && <div role="dialog" aria-modal className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSel(null)}><div onClick={e => e.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white p-6 dark:bg-slate-900">
      <div className="flex justify-between"><h3 className="text-2xl font-bold">{sel.title}</h3><button onClick={() => setSel(null)} aria-label="Close">✕</button></div>
      {sel.image && <img src={sel.image} alt="" className="my-3 w-full rounded" />}<h4 className="mt-3 font-semibold">Architecture</h4><p className="whitespace-pre-wrap">{sel.description}</p><h4 className="mt-3 font-semibold">Challenges</h4><p className="whitespace-pre-wrap">{sel.challenges}</p>
      <div className="mt-4 flex gap-3">{sel.demoUrl && <a className="btn" target="_blank" href={sel.demoUrl}>Live Demo</a>}{sel.githubUrl && <a className="rounded border px-4 py-2" target="_blank" href={sel.githubUrl}>GitHub</a>}</div></div></div>}
    <Sec id="skills" t="Skills"><div className="grid gap-4 sm:grid-cols-2">{skills.map(s => <div key={s.id}><div className="flex justify-between text-sm"><span>{s.name}</span><span>{s.level}%</span></div><div className="h-2 rounded bg-slate-200 dark:bg-slate-800"><div className="h-2 rounded bg-indigo-500" style={{ width: s.level + '%' }} /></div></div>)}</div></Sec>
    <Sec id="blog" t="Blog"><div className="grid gap-4 sm:grid-cols-2">{posts.map(p => <a key={p.id} href={`/blog/${p.slug}`} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800"><span className="text-xs text-indigo-500">{p.category}</span><h3 className="font-semibold">{p.title}</h3><p className="text-sm text-slate-500">{Math.max(1, Math.ceil(p.content.split(/\s+/).length / 200))} min read · {p.views} views</p></a>)}</div></Sec>
    <Sec id="contact" t="Contact"><form onSubmit={send} className="max-w-lg space-y-3"><input required className="in" placeholder="Name" value={msg.name} onChange={e => setMsg({ ...msg, name: e.target.value })} /><input required type="email" className="in" placeholder="Email" value={msg.email} onChange={e => setMsg({ ...msg, email: e.target.value })} /><textarea required rows={4} className="in" placeholder="Message" value={msg.body} onChange={e => setMsg({ ...msg, body: e.target.value })} /><button className="btn">Send</button> <span>{sent}</span></form></Sec>
    <footer className="py-8 text-center text-sm text-slate-500">© {new Date().getFullYear()} · <a href="/admin">Admin</a></footer>
  </>)
}
