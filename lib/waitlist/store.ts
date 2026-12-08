import { promises as fs } from "node:fs";
import path from "node:path";
import type { WaitlistInput } from "./schema";

export type WaitlistEntry = {
  email: string;
  role?: string;
  source: WaitlistInput["source"];
  createdAt: string;
};

export type AddResult = { ok: true; duplicate: boolean };

export interface WaitlistStore {
  readonly name: string;
  add(entry: WaitlistEntry): Promise<AddResult>;
}

/* -------------------------------------------------------------------------- *
 * Default adapter: append-only JSON file. Good for local development; swap it
 * for a hosted store by setting WAITLIST_STORE.
 * -------------------------------------------------------------------------- */

const FILE = path.join(process.cwd(), "data", "waitlist.json");

const jsonFileStore: WaitlistStore = {
  name: "json-file",
  async add(entry) {
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    let rows: WaitlistEntry[] = [];
    try {
      const raw = await fs.readFile(FILE, "utf8");
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) rows = parsed as WaitlistEntry[];
    } catch {
      // No file yet, or it is unreadable: start a fresh list.
    }
    if (rows.some((r) => r.email === entry.email)) return { ok: true, duplicate: true };
    rows.push(entry);
    await fs.writeFile(FILE, JSON.stringify(rows, null, 2), "utf8");
    return { ok: true, duplicate: false };
  },
};

/* -------------------------------------------------------------------------- *
 * Stubs. Each throws until its credentials and client are wired up, so a
 * misconfigured deployment fails loudly instead of dropping signups.
 * -------------------------------------------------------------------------- */

function stub(name: string, envVars: string[]): WaitlistStore {
  return {
    name,
    async add() {
      throw new Error(
        `Waitlist store "${name}" is selected but not implemented. ` +
          `Implement it in lib/waitlist/store.ts and set ${envVars.join(", ")}.`
      );
    },
  };
}

const supabaseStore = stub("supabase", ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"]);
const resendStore = stub("resend", ["RESEND_API_KEY", "RESEND_AUDIENCE_ID"]);
const airtableStore = stub("airtable", ["AIRTABLE_TOKEN", "AIRTABLE_BASE_ID", "AIRTABLE_TABLE"]);

export function getStore(): WaitlistStore {
  switch (process.env.WAITLIST_STORE) {
    case "supabase":
      return supabaseStore;
    case "resend":
      return resendStore;
    case "airtable":
      return airtableStore;
    default:
      return jsonFileStore;
  }
}
