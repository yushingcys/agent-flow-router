import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBrowserPath } from "../../../schema/common.ts";

/** `PATCH /browsers/{id}/proxy`. `mode: "custom"` is an enterprise feature
 *  and takes proxy credentials, so it is not offered. */
export default defineEndpoint({
    meta: {
        displayName: "Switch Browser Proxy",
        summary:
            "Change a running cloud browser's proxy: another country, a new address, or none.",
        description: "Change where a running browser's traffic comes from " +
            "without restarting it, so its tabs and logins stay: pick " +
            "another country, ask for a new address in the same one, or " +
            "switch the proxy off.",
        docsUrl: "https://docs.browser-use.com/cloud/browser/proxies",
        categories: ["browser-automation"],
        notes: [
            'Send one change: {"rotate": true}, {"mode": "managed", ' +
            '"country": "de"}, {"target": "https://..."} for a new address ' +
            'chosen for a site, or {"mode": "direct"} for no proxy.',
            'A browser without a proxy needs "mode": "managed" first.',
        ],
    },
    endpoint: "/browser-sessions/proxy",
    request: { method: "PATCH", path: "/api/v4/browsers/{browserId}/proxy" },
    input: {
        schema: {
            pathParams: zBrowserPath,
            body: z.object({
                mode: z.enum(["managed", "direct"]).describe(
                    "managed uses a residential proxy, direct none.",
                ).optional(),
                country: z.string().regex(/^[a-z]{2}$/).describe(
                    "Two-letter lowercase country, with mode managed.",
                ).optional(),
                rotate: z.boolean().describe(
                    "true gets a new address in the same country.",
                ).optional(),
                target: z.string().regex(/^https?:\/\//).describe(
                    "Get a new address for this site.",
                ).optional(),
            }).strict(),
        },
    },
    resources: {
        uses: [{ id: "browseruse/browser", key: "$.pathParams.browserId" }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
