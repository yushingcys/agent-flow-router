import { z } from "zod";

export function zMediaUrl(what: string) {
    return z.string()
        .max(2083)
        .regex(/^https:\/\/\S+$/, "must be a public https:// URL")
        .describe(`Public https:// URL of ${what}.`);
}
