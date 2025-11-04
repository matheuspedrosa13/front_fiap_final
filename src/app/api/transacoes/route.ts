import { proxy } from '@/app/api/__utils'
export async function GET(req: Request) { return proxy(req, '/transactions') }
export async function POST(req: Request) { return proxy(req, '/transactions') }
