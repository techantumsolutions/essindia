import { client } from '@/lib/db';
import {
  DEFAULT_UNAVAILABILITY_MESSAGE,
  DEFAULT_WELCOME_MESSAGE,
  MAX_CHAT_AUTO_MESSAGE_LENGTH,
  type ChatAutoMessages,
} from '@/lib/chat/auto-message-defaults';

let tableReady = false;

export async function ensureChatAutoMessagesTable() {
  if (tableReady) return;

  await client`
    CREATE TABLE IF NOT EXISTS "chat_auto_messages" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      "welcome_message" text NOT NULL,
      "unavailability_message" text NOT NULL,
      "created_at" timestamp DEFAULT now() NOT NULL,
      "updated_at" timestamp DEFAULT now() NOT NULL
    );
  `;

  tableReady = true;
}

function normalizeStoredMessage(value: unknown, fallback: string) {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed || fallback;
}

export async function getChatAutoMessages(): Promise<ChatAutoMessages> {
  try {
    await ensureChatAutoMessagesTable();
    const rows = await client`
      SELECT
        welcome_message as "welcomeMessage",
        unavailability_message as "unavailabilityMessage"
      FROM "chat_auto_messages"
      ORDER BY "created_at" ASC
      LIMIT 1;
    `;

    return {
      welcomeMessage: normalizeStoredMessage(rows[0]?.welcomeMessage, DEFAULT_WELCOME_MESSAGE),
      unavailabilityMessage: normalizeStoredMessage(
        rows[0]?.unavailabilityMessage,
        DEFAULT_UNAVAILABILITY_MESSAGE
      ),
    };
  } catch {
    return {
      welcomeMessage: DEFAULT_WELCOME_MESSAGE,
      unavailabilityMessage: DEFAULT_UNAVAILABILITY_MESSAGE,
    };
  }
}

export function normalizeChatAutoMessage(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > MAX_CHAT_AUTO_MESSAGE_LENGTH) return null;
  return trimmed;
}

export async function saveChatAutoMessages(messages: ChatAutoMessages): Promise<ChatAutoMessages> {
  await ensureChatAutoMessagesTable();

  const rows = await client`
    SELECT id FROM "chat_auto_messages" ORDER BY "created_at" ASC LIMIT 1;
  `;

  if (rows[0]?.id) {
    await client`
      UPDATE "chat_auto_messages"
      SET
        "welcome_message" = ${messages.welcomeMessage},
        "unavailability_message" = ${messages.unavailabilityMessage},
        "updated_at" = NOW()
      WHERE "id" = ${rows[0].id};
    `;
  } else {
    await client`
      INSERT INTO "chat_auto_messages" ("welcome_message", "unavailability_message")
      VALUES (${messages.welcomeMessage}, ${messages.unavailabilityMessage});
    `;
  }

  return messages;
}
