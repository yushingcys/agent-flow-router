import { defineProvider, presets } from "@shared/core";

/**
 * Fund Momentum (fundmomentum.vc) - deploying venture funds, their General
 * Partners and limited partners. Eight synchronous JSON endpoints of the v1
 * REST API on `https://fundmomentum.vc/_api`, auth `X-API-Key: <key>`.
 *
 * Billing is modeled for an AGENT key (pay per call): 1 credit = EUR 0.01
 * at the base pack, bigger packs are cheaper. Free, Starter and Pro plan
 * keys work too but draw on monthly quotas instead of credits. Rates read
 * 2026-12-22 from fundmomentum.vc/_api/mcp-tools. The response `_meta`
 * reports quota state in a shape that differs per key type, so it stays in
 * the payload and the derived count is the bill.
 *
 * TERMS (fundmomentum.vc/terms): paid records are licensed to the paying
 * account for its own use and may not be resold or redistributed as a
 * dataset or a substitute for the service. Bring your own key, or get
 * written consent before serving this from a shared key.
 */
export default defineProvider({
    name: "fundmomentum",
    meta: {
        displayName: "Fund Momentum",
        summary:
            "Venture funds that are writing checks now, with GP theses and LP records.",
        description: "Find venture funds that are actively deploying by " +
            "stage, country, industry and latest close, match a startup to " +
            "its ten best-fit funds, and read a fund's thesis, founder dos " +
            "and don'ts and General Partner profiles. Also lists limited " +
            "partners by country and type, and reports new fund closes as " +
            "they are published.",
        homepageUrl: "https://fundmomentum.vc",
        docsUrl: "https://fundmomentum.vc/mcp",
        categories: ["funding-data"],
        notes: [
            "Take fund slugs from a search or match result: they cannot be " +
            "built from a fund's name.",
            "Fund Momentum licenses paid records for the paying account's " +
            "own use: do not republish or resell them.",
        ],
    },
    auth: { inject: presets.auth.header("X-API-Key") },
    request: { baseUrl: "https://fundmomentum.vc/_api" },
    timeouts: { requestMs: 30_000, runMs: 40_000 },
    usage: {
        credits: {
            default: {
                label: "Fund Momentum credits",
                description: "EUR 0.01 per credit at the base pack.",
            },
        },
    },
    output: {
        /** API errors are `{error: {code, message, ...}}`; the 402 payment
         *  problem document adds a top-level `detail`. */
        fromError: ({ data, utils }) => {
            const message =
                utils.json.optionalGet(data.output, "$.error.message") ??
                    utils.json.optionalGet(data.output, "$.detail");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "Fund Momentum API error",
                raw: data.output,
            };
        },
    },
});
