'use client'
import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
const F: any = {
  projects: ['title', 'summary', 'description', 'challenges', 'tags:arr', 'image', 'demoUrl', 'githubUrl'],
  posts: ['title', 'slug', 'category', 'content'], skills: ['name', 'level:num'], timeline: ['kind', 'title', 'org', 'period', 'details'] }
const area = ['summary', 'description', 'challenges', 'content', 'details']
const api = (u: string, m = 'GET', b?: any) => fetch(u, { method: m, body: b && JSON.stringify(b) })
export default function Admin() {
  const [ok, setOk] = useState<boolean | null>(null), [tab, setTab] = useState('stats'), [rows, setRows] = useState<any[]>([]), [f, setF] = useState<any>({}), [edit, setEdit] = useState<number | null>(null), [st, setSt] = useState<any>({}), [cred, setCred] = useState({ email: '', password: '' }), [err, setErr] = useState('')
  const load = async (t = tab) => { const s = await api('/api/stats'); if (!s.ok) return setOk(false); setOk(true); setSt(await s.json()); if (t !== 'stats') setRows(await (await api('/api/' + t)).json()) }
  useEffect(() => { load() }, [tab])
  const login = async (e: any) => { e.preventDefault(); const r = await api('/api/login', 'POST', cred); r.ok ? load() : setErr('Invalid credentials') }
  const save = async (e: any) => { e.preventDefault(); const d: any = {}
    F[tab].forEach((k: string) => { const [n, ty] = k.split(':'); const v = f[n] ?? ''; d[n] = ty === 'num' ? +v : ty === 'arr' ? (Array.isArray(v) ? v : String(v).split(',').map(x => x.trim()).filter(Boolean)) : v })
    const r = edit ? await api(`/api/${tab}/${edit}`, 'PUT', d) : await api('/api/' + tab, 'POST', d); if (!r.ok) return alert('Save failed (duplicate slug / invalid data?)')
    setF({}); setEdit(null); load() }
  const del = async (id: number) => { if (confirm('Delete?')) { await api(`/api/${tab}/${id}`, 'DELETE'); load() } }
  if (ok === null) return <p className="p-6">Loading…</p>
  if (!ok) return <form onSubmit={login} className="mx-auto mt-20 max-w-sm space-y-3 p-4"><h1 className="text-2xl font-bold">Admin Login</h1><input className="in" placeholder="Email" onChange={e => setCred({ ...cred, email: e.target.value })} /><input className="in" type="password" placeholder="Password" onChange={e => setCred({ ...cred, password: e.target.value })} /><button className="btn w-full">Login</button><p className="text-red-500">{err}</p></form>
  return (<main className="mx-auto max-w-5xl p-4"><div className="mb-4 flex flex-wrap gap-2">{['stats', ...Object.keys(F), 'messages'].map(t => <button key={t} onClick={() => { setTab(t); setEdit(null); setF({}) }} className={`rounded border px-3 py-1 capitalize ${tab === t ? 'bg-indigo-600 text-white' : ''}`}>{t}{t === 'messages' && st.unread ? ` (${st.unread})` : ''}</button>)}<button className="ml-auto" onClick={async () => { await api('/api/login', 'DELETE'); setOk(false) }}>Logout</button></div>
    {tab === 'stats' && <div className="grid gap-4 sm:grid-cols-3">{[['Page views', st.pageViews], ['Most viewed project', st.topProject], ['Unread messages', st.unread]].map(([a, b]) => <div key={a} className="rounded border p-4"><p className="text-sm text-slate-500">{a}</p><p className="text-2xl font-bold">{b}</p></div>)}</div>}
    {F[tab] && <><form onSubmit={save} className="mb-6 grid gap-2 md:grid-cols-2">{F[tab].map((k: string) => { const n = k.split(':')[0]; const Tag: any = area.includes(n) ? 'textarea' : 'input'; return <Tag key={n} rows={5} className={`in ${area.includes(n) ? 'md:col-span-2' : ''}`} placeholder={n + (k.endsWith('arr') ? ' (comma separated)' : '')} value={f[n] ?? ''} onChange={(e: any) => setF({ ...f, [n]: e.target.value })} /> })}
      {tab === 'posts' && <div className="prose rounded border p-3 md:col-span-2"><b>Live preview</b><ReactMarkdown>{f.content || ''}</ReactMarkdown></div>}
      <p className="text-xs text-slate-500 md:col-span-2">Image: paste a cloud-storage URL (Cloudinary / Vercel Blob / Imgur).</p><button className="btn md:col-span-2">{edit ? 'Update' : 'Create'}</button></form>
      {rows.map(r => <div key={r.id} className="flex items-center justify-between gap-2 border-b py-2"><span className="truncate">{r.title || r.name}</span><span className="flex gap-3"><button onClick={() => { setEdit(r.id); setF({ ...r, tags: r.tags?.join(', ') }); scrollTo(0, 0) }}>Edit</button><button onClick={() => del(r.id)} className="text-red-500">Delete</button></span></div>)}</>}
    {tab === 'messages' && rows.map(m => <div key={m.id} className={`my-2 rounded border p-3 ${m.read ? 'opacity-60' : ''}`}><b>{m.name}</b> &lt;{m.email}&gt;<p className="whitespace-pre-wrap">{m.body}</p><button className="mr-3 text-indigo-500" onClick={async () => { await api(`/api/messages/${m.id}`, 'PUT', { read: !m.read }); load() }}>{m.read ? 'Mark unread' : 'Mark read'}</button><button className="text-red-500" onClick={() => del(m.id)}>Delete</button></div>)}
  </main>)
}
