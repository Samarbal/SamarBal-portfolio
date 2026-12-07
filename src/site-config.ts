/**
 * SITE CONFIG
 * -----------
 * Fill these in to publish links and files that are not in the repo yet.
 * Leave a value empty to hide it. The page does not render placeholder text
 * for a missing email, Upwork profile, CV, demo, repository, or image.
 *
 * email                  Public professional address. Powers the
 *                        "Start a Conversation" mailto button and the Email link.
 * upworkUrl              Full Upwork profile URL (https://…).
 * cvUrl                  CV file. Root-relative path or absolute URL,
 *                        for example "/samar-balousha-cv.pdf".
 * graduationRepository   GitHub URL for the graduation project.
 * graduationDemo         Working demo URL for the graduation project.
 * graduationVisuals      Grad-CAM / heatmap image paths or URLs.
 */
export const siteConfig = {
  email: '',
  upworkUrl: '',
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

/** Accepts http(s) URLs and root-relative paths. Anything else is treated as unset. */
export function usableLink(value: string) {
  const link = value.trim()
  if (!link) return ''
  if (/^https?:\/\//i.test(link) || link.startsWith('/')) return link
  return ''
}
