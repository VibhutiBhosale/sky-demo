import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
const COOKIE = 'sky_token';

export async function issueJwt(payload: object) {
  return await new SignJWT(payload).setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d').sign(new TextEncoder().encode(process.env.JWT_SECRET!));
}

export function setAuthCookie(token: string) {
  cookies().set(COOKIE, token, { httpOnly: true, secure: true, sameSite: 'lax', path: '/' });
}

export async function getUserFromRequest(req: Request) {
  const token = (req.headers.get('cookie') ?? '').split('; ').find(c => c.startsWith('sky_token='))?.split('=')[1];
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(process.env.JWT_SECRET!));
    return payload; // { userId, email }
  } catch { return null; }
}
