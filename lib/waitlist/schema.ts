import { z } from "zod";

export const ROLE_OPTIONS = [
  "Founder",
  "Sales",
  "RevOps",
  "Support / CS",
  "Marketing",
  "Other",
] as const;

export const SOURCES = ["hero", "footer"] as const;

/** Free-mail domains, rejected only when WAITLIST_WORK_EMAIL_ONLY=true. */
export const FREE_MAIL = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.uk",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "msn.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "gmx.com",
  "gmx.de",
  "mail.com",
  "yandex.com",
  "zoho.com",
]);

export const waitlistSchema = z.object({
  email: z.string().trim().toLowerCase().min(5).max(254).email(),
  role: z.enum(ROLE_OPTIONS).optional(),
  source: z.enum(SOURCES),
  /**
   * Honeypot. Bots fill it; people never see it. Any string parses, so the
   * route can answer a bot with a plain 200 instead of revealing the trap.
   */
  company_website: z.string().max(200).optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;

export function isFreeMail(email: string): boolean {
  const domain = email.split("@")[1]?.toLowerCase() ?? "";
  return FREE_MAIL.has(domain);
}
