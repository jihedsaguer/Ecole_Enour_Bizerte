// Settings of the pre-registration form. Labels and messages live in the locale
// files (`preRegistration.*`); the recipient comes from the contact data.
import { contact } from '@/data/contact.ts'

/** Grades the school teaches (1 to 6); also the suffixes of their label keys. */
export const gradeLevels = [
  'grade1',
  'grade2',
  'grade3',
  'grade4',
  'grade5',
  'grade6',
] as const

export type GradeLevel = (typeof gradeLevels)[number]

/**
 * Maximum lengths, in characters. They keep the prepared mailto: URL near
 * 3,000 characters even when every field is filled with accented or Arabic text
 * (each such character takes 6 characters once URL-encoded).
 */
export const maxLengths = {
  parentName: 60,
  phone: 20,
  email: 100,
  childName: 40,
  message: 300,
} as const

/** Lenient phone check: digit count only, no national format. */
export const phoneDigits = { min: 8, max: 15 } as const

/** Address the prepared email is written to. */
export const recipientEmail = contact.email.display
