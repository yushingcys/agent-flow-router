import { defineProvider, presets } from "@shared/core";

/**
 * ByteDance - BytePlus ModelArk ("Ark"), ported from the hosted gateway
 * `adaptors/bytedance/*`.
 *
 * ByteDance is the PLATFORM: one credential, one base URL, several model
 * families. Seedance (video) runs on the async task API - submit, then poll
 * (`schema/task.ts`). Seedream (images) answers in one synchronous call
 * (`schema/image.ts`). One endpoint per model (design D1), because the models
 * differ in CAPABILITY, not only price; layer decomposition is its own
 * endpoint because it takes other inputs and bills per layer.
 *
 * The Seedance lifecycle is authored on the Seedance endpoints, not here: a
 * provider lifecycle would fall through to the synchronous image endpoints.
 */
export default defineProvider({
    name: "bytedance",
    meta: {
        displayName: "ByteDance",
        summary:
            "AI video and image generation on BytePlus ModelArk with ByteDance Seedance and Seedream.",
        description:
            "AI video and image generation on BytePlus ModelArk. The ByteDance " +
            "Seedance family - create videos from a text prompt, animate a " +
            "still image, or remix reference images, video, and audio, with " +
            "synchronized sound. The Seedream family generates and edits " +
            "images, renders text in them, and splits a picture into " +
            "editable layers. Per-model limits (durations, resolutions, " +
            "reference budgets) are declared on each endpoint.",
        homepageUrl: "https://byteplus.com",
        docsUrl: "https://docs.byteplus.com/en/docs/ModelArk",
        categories: ["video-generation", "image-generation"],
        notes: [
            "Media URLs must be public https:// URLs - they are fetched " +
            "server-side, so the target has to be reachable.",
            "Results come back as download links that EXPIRE in about 24 " +
            "hours - download them promptly.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: {
        baseUrl: "https://ark.ap-southeast.bytepluses.com",
        headers: { Accept: "application/json" },
    },
    // mirrors v1 endpoints/video-generation/endpoint.ts `timeouts` (design
    // D10): 60s per HTTP call (30s sat right on a latency cliff and killed
    // submits that would have succeeded), 30min per run (2.5's 30-second
    // outputs run well past 15 minutes), poll every 60s.
    timeouts: { requestMs: 60_000, runMs: 1_800_000, pollMs: 60_000 },
    output: {
        // THE error-digestion hook (design D12). Ark submit failures return a
        // pure `{error: {code, message, param, type}}` envelope, which buries
        // the message one level deeper than anyone looks; terminal task bodies
        // carry the same `error` object alongside id/status. One reader covers
        // both, and the raw body is kept under `raw` (digest, never hide).
        fromError: ({ data, utils }) => {
            const nested = utils.json.optionalGet(
                data.output,
                "$.error.message",
            );
            const flat = utils.json.optionalGet(data.output, "$.message");
            const code = utils.json.optionalGet(data.output, "$.error.code");
            const message = typeof nested === "string"
                ? nested
                : typeof flat === "string"
                ? flat
                : "ByteDance API error";
            return {
                message,
                ...(typeof code === "string" ? { code } : {}),
                raw: data.output,
            };
        },
    },
    usage: {
        /** THE credit system (design D26): BytePlus publishes its rate cards
         *  directly in US dollars (per 1M video tokens, per image), so the pool IS
         *  dollars — the same posture as apify. Every endpoint's model pins
         *  its published per-line $ draws; the $/credit conversion and any
         *  markup are the broker card's job, not the connector's. */
        credits: { default: { label: "US dollars" } },
        /** The vendor reports NO monetary total — Ark's `usage` block is raw
         *  token COUNTS, which the evidence fns already read. So the claim is
         *  always empty (the derived fold settles) and this fn's whole job is
         *  the D27 strip: billing facts never ride the payload. `pluck`, not
         *  `omit` — the removal is exactly `$.usage`, not a deep key-walk.
         *  The count stays public as `usage.evidence`, keyed by the rate line
         *  that priced it. */
        consolidate: ({ data, utils }) => ({
            credits: {},
            output: utils.json.pluck(data.output, "$.usage").rest,
        }),
        // No provider-level model/estimate/evidence: every endpoint has ≥2
        // metered lines (resolution × reference-video tier), so the compiler
        // requires DOC-level fns anyway — a generic provider fn could not know
        // which line a count belongs to (design D3).
    },
});
