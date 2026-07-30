import type { ContactChannel } from "@/types/content";

function normalizePhoneNumber(value: string) {
  return value.replace(/[^\d+]/g, "");
}

export function getContactHref(channel: ContactChannel, message?: string) {
  if (channel.isPlaceholder || !channel.value?.trim()) {
    return null;
  }

  if (channel.kind === "email") {
    return `mailto:${channel.value.trim()}`;
  }

  const phoneNumber = normalizePhoneNumber(channel.value);

  if (channel.kind === "phone") {
    return `tel:${phoneNumber}`;
  }

  const internationalNumber = phoneNumber.replace(/^\+/, "");
  const encodedMessage = message?.trim()
    ? `?text=${encodeURIComponent(message.trim())}`
    : "";

  return `https://wa.me/${internationalNumber}${encodedMessage}`;
}
