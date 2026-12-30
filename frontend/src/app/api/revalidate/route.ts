import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { env } from '@/lib/env';

export async function POST(request: Request) {
  const secret = request.headers.get('x-revalidate-secret') ?? '';
  if (!env.revalidateSecret || secret !== env.revalidateSecret) {
    return NextResponse.json({ revalidated: false, message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { tags?: string[] };
    const tags = Array.isArray(body.tags) ? body.tags : ['yugtechs:globals'];
    for (const tag of tags) {
      revalidateTag(tag);
    }
    return NextResponse.json({ revalidated: true, tags });
  } catch {
    return NextResponse.json({ revalidated: false, message: 'Invalid JSON body' }, { status: 400 });
  }
}
