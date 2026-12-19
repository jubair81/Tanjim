import { NextResponse as R } from 'next/server'
import bcrypt from 'bcryptjs'
import { sign } from '@/lib/auth'
export async function POST(req: Request) {
  const { email, password } = await req.json()
  const ok = email === process.env.ADMIN_EMAIL && (await bcrypt.compare(password || '', process.env.ADMIN_PASSWORD_HASH || ''))
  if (!ok) return R.json({ error: 'Invalid credentials' }, { status: 401 })
  const r = R.json({ ok: 1 })
  r.cookies.set('t', await sign(), { httpOnly: true, secure: true, sameSite: 'strict', path: '/', maxAge: 604800 })
  return r
}
export async function DELETE() { const r = R.json({ ok: 1 }); r.cookies.delete('t'); return r }
