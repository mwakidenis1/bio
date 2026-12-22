import { decode, encode } from 'next-auth/jwt'

export async function createToken(payload: {
  userId: string
  email: string
  role: string
}) {
  return encode({ token: payload, secret: process.env.NEXTAUTH_SECRET! })
}

export async function verifyToken(token: string) {
  return decode({ token, secret: process.env.NEXTAUTH_SECRET! })
}