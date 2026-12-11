import { NextResponse } from 'next/server'
export const dynamic = 'force-dynamic'
export async function GET() {
  return NextResponse.json({ count: Object.keys(process.env).length, keys: Object.keys(process.env).sort() })
}