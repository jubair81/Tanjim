import { M } from '@/lib/models'
import { isAdmin } from '@/lib/auth'
import { NextResponse as R } from 'next/server'
export async function PUT(req: Request, { params }: any) {
  const { m, id } = await params
  if (!M[m] || !(await isAdmin())) return R.json({}, { status: 401 })
  const d = await req.json(); delete d.id
  try { return R.json(await M[m].update({ where: { id: +id }, data: d })) } catch { return R.json({ error: 'bad data' }, { status: 400 }) }
}
export async function DELETE(_: Request, { params }: any) {
  const { m, id } = await params
  if (!M[m] || !(await isAdmin())) return R.json({}, { status: 401 })
  await M[m].delete({ where: { id: +id } }); return R.json({ ok: 1 })
}
