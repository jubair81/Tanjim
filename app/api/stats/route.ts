import { db } from '@/lib/db'
import { isAdmin } from '@/lib/auth'
import { NextResponse as R } from 'next/server'
export async function GET() {
  if (!(await isAdmin())) return R.json({}, { status: 401 })
  const [s, top, unread] = await Promise.all([db.stat.findUnique({ where: { id: 'site' } }), db.project.findFirst({ orderBy: { views: 'desc' } }), db.message.count({ where: { read: false } })])
  return R.json({ pageViews: s?.count || 0, topProject: top ? `${top.title} (${top.views})` : '—', unread })
}
