import { db } from '@/lib/db'
import { isAdmin } from '@/lib/auth'
import { NextResponse as R } from 'next/server'
export const M: any = { projects: db.project, posts: db.post, skills: db.skill, timeline: db.timeline, messages: db.message }
export async function GET(_: Request, { params }: any) {
  const { m } = await params; const t = M[m]
  if (!t) return R.json([], { status: 404 })
  if (m === 'messages' && !(await isAdmin())) return R.json([], { status: 401 })
  return R.json(await t.findMany({ orderBy: { id: 'desc' } }))
}
export async function POST(req: Request, { params }: any) {
  const { m } = await params; const t = M[m]
  if (!t) return R.json({}, { status: 404 })
  if (m !== 'messages' && !(await isAdmin())) return R.json({}, { status: 401 })
  const d = await req.json(); delete d.id
  if (m === 'messages') { d.read = false; if (!d.name || !d.email || !d.body) return R.json({}, { status: 400 }) }
  try { return R.json(await t.create({ data: d })) } catch (e) { return R.json({ error: 'bad data' }, { status: 400 }) }
}
