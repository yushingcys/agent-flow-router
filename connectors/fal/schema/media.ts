import { z } from "zod";

/** fal also takes data URIs; inline base64 would bloat the run record. */
export function zMediaUrl(what: string) {
    return z.string()
        .regex(/^https:\/\/\S+$/, "must be a public https:// URL")
        .describe(`Public https:// URL of ${what}.`);
}
