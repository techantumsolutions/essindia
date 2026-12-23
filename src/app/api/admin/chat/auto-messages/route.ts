import { NextResponse } from 'next/server';
import { getAdminSessionServer } from '@/lib/auth/session';
import { unauthorized } from '@/lib/cms/api-response';
import {
  getChatAutoMessages,
  normalizeChatAutoMessage,
  saveChatAutoMessages,
} from '@/lib/chat/auto-messages';

function canManage(role: string) {
  return role === 'super_admin' || role === 'admin';
}

export async function GET() {
  const session = await getAdminSessionServer();
  if (!session || !canManage(session.role)) return unauthorized();

  try {
    const messages = await getChatAutoMessages();
    return NextResponse.json(messages);
  } catch (error) {
    console.error('Error fetching chat auto messages:', error);
    return NextResponse.json({ error: 'Failed to load default chat messages' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSessionServer();
  if (!session || !canManage(session.role)) return unauthorized();

  try {
    const body = await request.json();
    const welcomeMessage = normalizeChatAutoMessage(body?.welcomeMessage);
    const unavailabilityMessage = normalizeChatAutoMessage(body?.unavailabilityMessage);

    if (!welcomeMessage || !unavailabilityMessage) {
      return NextResponse.json(
        { error: 'Enter both the welcome message and the unavailability message.' },
        { status: 400 }
      );
    }

    const saved = await saveChatAutoMessages({ welcomeMessage, unavailabilityMessage });
    return NextResponse.json(saved);
  } catch (error) {
    console.error('Error saving chat auto messages:', error);
    return NextResponse.json({ error: 'Failed to save default chat messages' }, { status: 500 });
  }
}
