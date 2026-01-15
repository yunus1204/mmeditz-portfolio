export function generateWhatsAppMessage(
  duration?: string,
  category?: string,
  videoTitle?: string,
  notes?: string,
  link?: string,
): string {
  const parts = [
    "Hi MMeditz,",
    `I want a ${duration || "30 second"} reel edit.`,
    category ? `Style: ${category}.` : "",
    videoTitle ? `Reference: ${videoTitle}.` : "",
    link ? `Footage link: ${link}.` : "",
    notes ? `My notes: ${notes}.` : "",
  ]
    .filter(Boolean)
    .join(" ")

  return parts
}

export function getWhatsAppLink(phoneNumber: string, message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=${encoded}`
}

export function getCallLink(phoneNumber: string): string {
  return `tel:${phoneNumber}`
}

export function getEmailLink(email: string, subject?: string): string {
  const params = new URLSearchParams()
  if (subject) params.append("subject", subject)
  return `mailto:${email}${params.toString() ? "?" + params.toString() : ""}`
}
