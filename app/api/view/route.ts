import { db } from '@/lib/db'
import { NextResponse as R } from 'next/server'
export async function POST(req: Request) {
  const { type, id } = await req.json()
  if (type === 'project') await db.project.update({ where: { id: +id }, data: { views: { increment: 1 } } }).catch(() => {})
  else await db.stat.upsert({ where: { id: 'site' }, create: { id: 'site', count: 1 }, update: { count: { increment: 1 } } })
  return R.json({ ok: 1 })
}
