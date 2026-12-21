import { jwtVerify, createJWT } from 'next-auth/jwt'

export async function createToken(payload: {
  userId: string
  email: string
  role: string
}) {
  return await createJWT(payload)
}

export async function verifyToken(token: string) {
  const payload = await jwtVerify(token, process.env.NEXTAUTH_SECRET!)
  return payload.payload
}