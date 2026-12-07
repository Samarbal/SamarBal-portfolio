/**
 * SITE CONFIG
 * -----------
 * Fill these in to publish links and files that are not in the repo yet.
 * Leave a value empty to hide it. The page does not render placeholder text
 * for a missing email, Upwork profile, CV, demo, repository, or image.
 *
 * email                  Public professional address. Powers the
 *                        "Start a Conversation" mailto button and the Email link.
 * phone                  Contact-section phone link, E.164, for example "+972597054114".
 *                        Also enables the WhatsApp icon (wa.me) in Contact only.
 * upworkUrl              Full Upwork profile URL (https://…).
 * cvUrl                  CV file. Root-relative path or absolute URL,
 *                        for example "/samar-balousha-cv.pdf".
 * graduationRepository   GitHub URL for the graduation project.
 * graduationDemo         Working demo URL for the graduation project.
 * graduationVisuals      Grad-CAM / heatmap image paths or URLs.
 */
export const siteConfig = {
  email: '2004samr@gmail.com',
  phone: '+972597054114',
  upworkUrl: 'https://www.upwork.com/freelancers/~011609050eeb7a5ded',
  cvUrl: '',
  graduationRepository: '',
  graduationDemo: '',
  graduationVisuals: [] as string[],
}

export function usableEmail(value: string) {
  const email = value.trim()
  if (!email || /\s/.test(email) || !email.includes('@')) return ''
  return email.replace(/^mailto:/i, '')
}

/** E.164 phone number. Empty string means the phone and WhatsApp links stay hidden. */
export function usablePhone(value: string) {
  const phone = value.trim()
  if (!/^\+[1-9]\d{7,14}$/.test(phone)) return ''
  return phone
}

export function whatsAppUrl(phone: string) {
  return `https://wa.me/${phone.replace(/\D/g, '')}`
}

/** Accepts http(s) URLs and root-relative paths. Anything else is treated as unset. */
export function usableLink(value: string) {
  const link = value.trim()
  if (!link) return ''
  if (/^https?:\/\//i.test(link) || link.startsWith('/')) return link
  return ''
}
