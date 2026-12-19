import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
const key = () => new TextEncoder().encode(process.env.JWT_SECRET)
export const sign = () => new SignJWT({ a: 1 }).setProtectedHeader({ alg: 'HS256' }).setExpirationTime('7d').sign(key())
export async function isAdmin() {
  const t = (await cookies()).get('t')?.value
  if (!t) return false
  try { await jwtVerify(t, key()); return true } catch { return false }
}
