export const DEFAULT_WELCOME_MESSAGE =
  'Hello! Welcome to ESS India. May I please know your name?';

export const DEFAULT_UNAVAILABILITY_MESSAGE =
  'Our team is busy right now. Please provide your email and mobile number, our team will get back to you soon.';

export const MAX_CHAT_AUTO_MESSAGE_LENGTH = 1000;

export type ChatAutoMessages = {
  welcomeMessage: string;
  unavailabilityMessage: string;
};

export function isUnavailabilityBotMessage(
  message: string,
  currentUnavailabilityMessage = DEFAULT_UNAVAILABILITY_MESSAGE
) {
  const text = message.trim();
  if (!text) return false;
  const lower = text.toLowerCase();
  return (
    text === currentUnavailabilityMessage.trim() ||
    text === DEFAULT_UNAVAILABILITY_MESSAGE ||
    lower.includes('our team is busy right now')
  );
}

export function isLeadPromptBotMessage(
  message: string,
  currentUnavailabilityMessage = DEFAULT_UNAVAILABILITY_MESSAGE
) {
  const lower = message.toLowerCase();
  return (
    isUnavailabilityBotMessage(message, currentUnavailabilityMessage) ||
    lower.includes('provide your email') ||
    lower.includes('busy right now')
  );
}
