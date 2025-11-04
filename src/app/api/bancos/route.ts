import { proxy } from '@/app/api/__utils'
export async function GET(req: Request) { return proxy(req, '/banks') }
export async function POST(req: Request) { return proxy(req, '/banks') }
