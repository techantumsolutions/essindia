import { NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/cms/auth';
import { siteSettingsRepository } from '@/repositories/site-settings.repository';
import { unauthorized, serverError } from '@/lib/cms/api-response';
import { z } from 'zod';

const contactFormSchema = z.object({
  title: z.string().trim().min(1, 'Form heading is required'),
  disclaimer: z.string().optional().default(''),
  buttonText: z.string().optional().default(''),
  points: z.array(z.string()).optional().default([]),
});

const toggleContactFormSchema = z.object({
  id: z.string().min(1, 'Form id is required'),
  isActive: z.boolean(),
});

export async function GET() {
  if (!(await isAdminRequest())) return unauthorized();
  try {
    const forms = await siteSettingsRepository.getBlogContactForms();
    return NextResponse.json({ forms });
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(request: Request) {
  if (!(await isAdminRequest())) return unauthorized();
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const forms = await siteSettingsRepository.addBlogContactForm(parsed.data);
    return NextResponse.json({ forms }, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminRequest())) return unauthorized();
  try {
    const body = await request.json();
    const parsed = toggleContactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const forms = await siteSettingsRepository.toggleBlogContactForm(parsed.data.id, parsed.data.isActive);
    return NextResponse.json({ forms });
  } catch (error) {
    return serverError(error);
  }
}
