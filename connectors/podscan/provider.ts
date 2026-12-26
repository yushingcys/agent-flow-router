import { defineProvider, presets, UsageModelKind } from "@shared/core";

/**
 * Podscan (podscan.fm) - podcast intelligence: full transcripts, people,
 * sponsors, topics, public-company mentions, charts and audience estimates
 * for 4M+ podcasts. Synchronous JSON over `https://podscan.fm/api/v1`,
 * auth `Authorization: Bearer <key>`.
 *
 * Source: the vendor's OpenAPI at podscan.fm/docs/rest-api.json, read from
 * the public web archive copy of 2026-12-20 because the live site answers
 * automated clients with a browser challenge.
 *
 * RATE CARD (podscan.fm/pricing, 2026-11-23): plans carry a daily request
 * allowance (Premium $100/month, 2,000 a day) and metered billing adds
 * requests beyond it at $5.00 per 1,000. Every call is one request,
 * whatever its page size or number of ids. Responses carry no usage
 * receipt, so the derived count is the bill.
 *
 * Read-only by design. Left out: everything under /teams (one pooled team
 * account), writes that change shared records or queue work (suggest,
 * retranscribe, reanalyze, resummarize, diarization, deep scan), and what
 * needs a paid add-on (listener engagement, exports, contact exports).
 */
export default defineProvider({
    name: "podscan",
    meta: {
        displayName: "Podscan",
        summary:
            "Podcast search, transcripts, charts, guests, sponsors and audience data.",
        description: "Search what was said on 4M+ podcasts. Read episode " +
            "transcripts with their hosts, guests, sponsors, topics and " +
            "sentiment. Find shows by RSS, Apple or Spotify id, see who " +
            "sponsors them and who listens, rate brand safety, follow " +
            "Apple and Spotify charts, and track topics and public " +
            "companies as podcasts discuss them.",
        homepageUrl: "https://podscan.fm",
        docsUrl: "https://podscan.fm/docs/rest-api",
        categories: ["podcasts"],
        notes: [
            "Ids are opaque: pd_ podcasts, ep_ episodes, en_ people and " +
            "brands, pb_ publishers. Take them from a search or lookup.",
            "Episode results include the full transcript by default. Set " +
            "`exclude_transcript` when you do not need it.",
            "Hosts, guests, sponsors, topics and audience figures are " +
            "extracted by AI and can be wrong or missing.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: {
        baseUrl: "https://podscan.fm/api/v1",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 60_000, runMs: 90_000 },
    usage: {
        credits: {
            default: {
                label: "Podscan API requests",
                description: "$5.00 per 1,000 requests beyond the plan's " +
                    "daily allowance.",
            },
        },
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "API request",
            consumes: { credit: "default", amount: 1 },
        },
    },
    output: {
        /** Rate limits answer `{message, error: <code>}`; the rest answer
         *  `{message}` or `{error: <text>}`. */
        fromError: ({ data, utils }) => {
            const found = [
                utils.json.optionalGet(data.output, "$.message"),
                utils.json.optionalGet(data.output, "$.error"),
                data.output,
            ].find((v) => typeof v === "string" && v !== "");
            return {
                message: typeof found === "string"
                    ? found
                    : "Podscan API error",
                raw: data.output,
            };
        },
    },
});
