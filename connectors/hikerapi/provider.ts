import { defineProvider, presets, UsageModelKind } from "@shared/core";

/**
 * HikerAPI (hikerapi.com) — fast, structured Instagram social graph and media
 * API against `https://api.hikerapi.com`, authenticated via the `x-access-key`
 * header (`HIKERAPI_API_KEY`).
 *
 * Billing: one credit pool `default` representing prepaid HikerAPI requests
 * (~$1 per 1,000 requests = $0.001/request). Each successful 200 response on
 * these endpoints consumes 1 request; 404, 422, 429, and 5xx responses settle
 * at $0.
 */
export default defineProvider({
    name: "hikerapi",
    meta: {
        displayName: "HikerAPI",
        summary:
            "Instagram profiles, followers, following, tagged posts, comments, and likers for social-graph intelligence.",
        description:
            "High-throughput Instagram data API exposing public user profiles, " +
            "paginated follower and following lists, tagged posts, media " +
            "comments, and post likers — ideal for close-tie social graph " +
            "discovery and creator research.",
        homepageUrl: "https://hikerapi.com",
        docsUrl: "https://hikerapi.com/docs",
        categories: ["instagram"],
        notes: [
            "Each successful request consumes 1 HikerAPI request credit (~$0.001/request); 404/422/429/5xx errors settle at $0.",
            "Pagination cursors (`next_page_id` -> `page_id`) are short-lived; request subsequent pages promptly to avoid duplicates.",
            "Pass `safe_int: true` on v2/v3 endpoints when consuming large Instagram numeric IDs in environments sensitive to 64-bit precision.",
        ],
    },
    auth: { inject: presets.auth.header("x-access-key") },
    request: {
        baseUrl: "https://api.hikerapi.com",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 30_000, runMs: 35_000 },
    usage: {
        credits: {
            default: {
                label: "HikerAPI requests",
                description:
                    "Prepaid HikerAPI request credits (~$1 per 1,000 requests).",
            },
        },
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "request",
            consumes: { credit: "default", amount: 1 },
        },
    },
    output: {
        /** FastAPI error responses carry `{ detail: string | ValidationError[], exc_type? }`.
         *  Vendor non-2xx is DATA — the engine zero-bills it. */
        fromError: ({ data, utils }) => {
            const detail = utils.json.optionalGet(data.output, "$.detail");
            const firstMsg = Array.isArray(detail) && detail.length > 0
                ? utils.json.optionalGet(detail[0], "$.msg")
                : undefined;
            const rawMsg = utils.json.optionalGet(data.output, "$.message");
            const message = typeof detail === "string" && detail !== ""
                ? detail
                : typeof firstMsg === "string" && firstMsg !== ""
                ? firstMsg
                : typeof rawMsg === "string" && rawMsg !== ""
                ? rawMsg
                : "HikerAPI error";
            const excType = utils.json.optionalGet(data.output, "$.exc_type");
            const code = typeof excType === "string" && excType !== ""
                ? excType
                : undefined;
            return {
                message,
                ...(code !== undefined ? { code } : {}),
                raw: data.output,
            };
        },
    },
});
