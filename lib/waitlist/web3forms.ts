/**
 * Sends a waitlist signup to Web3Forms, which emails it to the inbox the
 * access key belongs to.
 *
 * Web3Forms only accepts submissions from the browser on its free plan
 * (server requests get a 403 asking for Pro and an IP allowlist), so this runs
 * client-side and the key is public by design: it can only deliver mail to
 * your own inbox. The key lives in NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY, set in
 * .env.local or the host's env settings, never in the code.
 */
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";

const SOURCE_LABEL = {
  hero: "Homepage hero",
  footer: "Waitlist section",
} as const;

export async function sendToWeb3Forms({
  email,
  role,
  source,
}: {
  email: string;
  role?: string;
  source: keyof typeof SOURCE_LABEL;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `New waitlist signup: ${email}`,
      from_name: "Maeosan waitlist",
      // Web3Forms uses "email" as the reply-to address.
      email,
      role: role || "Not given",
      signed_up_from: SOURCE_LABEL[source],
      // Web3Forms' own bot check: a real visitor never sets it.
      botcheck: false,
    }),
  });
  const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
  if (!res.ok || !data?.success) {
    return { ok: false, error: "Something went wrong. Try again." };
  }
  return { ok: true };
}
