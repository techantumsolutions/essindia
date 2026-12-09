import { NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/cms/auth';
import { siteSettingsRepository } from '@/repositories/site-settings.repository';
import { unauthorized, serverError } from '@/lib/cms/api-response';
import { z } from 'zod';

const authorSchema = z.object({
  name: z.string().trim().min(1, 'Author name is required'),
  role: z.string().optional().default(''),
  bio: z.string().optional().default(''),
  avatar: z.string().optional().default(''),
});

const toggleAuthorSchema = z.object({
  id: z.string().min(1, 'Author id is required'),
  isActive: z.boolean(),
});

export async function GET() {
  if (!(await isAdminRequest())) return unauthorized();
  try {
    const authors = await siteSettingsRepository.getBlogAuthors();
    return NextResponse.json({ authors });
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(request: Request) {
  if (!(await isAdminRequest())) return unauthorized();
  try {
    const body = await request.json();
    const parsed = authorSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const authors = await siteSettingsRepository.addBlogAuthor(parsed.data);
    return NextResponse.json({ authors }, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminRequest())) return unauthorized();
  try {
    const body = await request.json();
    const parsed = toggleAuthorSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const authors = await siteSettingsRepository.toggleBlogAuthor(parsed.data.id, parsed.data.isActive);
    return NextResponse.json({ authors });
  } catch (error) {
    return serverError(error);
  }
}
