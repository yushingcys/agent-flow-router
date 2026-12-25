import { z } from "zod";

/** `POST /web/enrich/live` request body (`x-api-version: 2025-11-01`). */
export const zWebEnrichLiveBody = z.strictObject({
    urls: z.array(
        z.string().regex(/^https?:\/\/\S+$/).describe(
            "Public webpage URL including http:// or https://.",
        ),
    ).min(1).max(10).describe(
        "1 to 10 public http(s) URLs to fetch in real time.",
    ),
    human_mode: z.boolean().describe(
        "Use a browser-like fetch path for sites behind bot protections such as Cloudflare.",
    ).optional(),
});
