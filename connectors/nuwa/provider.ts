import { defineProvider, presets } from "@shared/core";

/**
 * Nuwa World (platform.nuwa.world / gateway.nuwa.world) — visual identity
 * face search and open-web deep research intelligence APIs.
 *
 * Mixed sync/async provider: `face-search` is a multipart async task
 * (authors its own `lifecycle.start` / `lifecycle.poll`), while
 * `deep-research` is a synchronous JSON POST. Keeping `lifecycle` off the
 * provider prevents it from overriding the synchronous endpoint.
 *
 * Credit pool: Nuwa meters flat credits per call (10 for face search, 20 for
 * deep research). Starter plan is $49 / 500 credits ($0.098/credit).
 */
export default defineProvider({
    name: "nuwa",
    meta: {
        displayName: "Nuwa",
        summary:
            "Visual identity reverse face search and open-web deep research intelligence APIs.",
        description:
            "Nuwa World intelligence infrastructure — query the Nuwa Visual " +
            "Identity Graph to reverse-search a face across the open web " +
            "(top 10 matching profiles with confidence scores and thumbnails), " +
            "or run open-web deep research to synthesize structured summaries, " +
            "key facts, and cited sources.",
        homepageUrl: "https://platform.nuwa.world",
        docsUrl: "https://gateway.nuwa.world/docs",
        categories: ["people-enrichment", "web-search"],
        notes: [
            "Nuwa meters flat credits per call: 10 credits for face search, " +
            "20 credits for deep research.",
            "Failed requests and upstream errors settle at $0.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: {
        baseUrl: "https://gateway.nuwa.world",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 120_000, runMs: 300_000, pollMs: 4_000 },
    usage: {
        credits: {
            default: {
                label: "Nuwa credits",
                description:
                    "Nuwa World API credits (Starter plan: $49 per 500 credits = $0.098/credit).",
            },
        },
    },
    output: {
        fromError: ({ data, utils }) => {
            const nestedMsg = utils.json.optionalGet(
                data.output,
                "$.error.message",
            );
            const nestedCode = utils.json.optionalGet(
                data.output,
                "$.error.code",
            );
            const detail = utils.json.optionalGet(data.output, "$.detail");
            const flatMsg = utils.json.optionalGet(data.output, "$.message");
            const firstDetailMsg = Array.isArray(detail) &&
                    detail.length > 0 &&
                    detail[0] !== null &&
                    typeof detail[0] === "object" &&
                    !Array.isArray(detail[0]) &&
                    typeof detail[0].msg === "string"
                ? detail[0].msg
                : undefined;
            const message = typeof nestedMsg === "string" && nestedMsg !== ""
                ? nestedMsg
                : typeof detail === "string" && detail !== ""
                ? detail
                : typeof firstDetailMsg === "string" && firstDetailMsg !== ""
                ? firstDetailMsg
                : typeof flatMsg === "string" && flatMsg !== ""
                ? flatMsg
                : "Nuwa API error";
            const code = typeof nestedCode === "string" && nestedCode !== ""
                ? nestedCode
                : undefined;
            return {
                message,
                ...(code !== undefined ? { code } : {}),
                raw: data.output,
            };
        },
    },
});
