import { proxy } from '@/app/api/__utils'
export async function GET(req: Request, ctx: any) { return proxy(req, '/transactions/' + ctx.params.id) }
export async function PUT(req: Request, ctx: any) { return proxy(req, '/transactions/' + ctx.params.id) }
export async function DELETE(req: Request, ctx: any) { return proxy(req, '/transactions/' + ctx.params.id) }
