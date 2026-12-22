import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zLpFilterQueryParams } from "../../schema/lp-filter.ts";

/** GET /v1/lps - limited-partner records. BILLING: 1 credit per LP
 *  returned. */
export default defineEndpoint({
    meta: {
        displayName: "Search Limited Partners",
        summary:
            "List limited partners by country, type and emerging-manager backing.",
        description: "Find the institutions that back venture funds. " +
            "Returns each LP's name, type, headquarters, geographic focus, " +
            "website and whether it has backed emerging managers.",
        docsUrl: "https://fundmomentum.vc/openapi.json",
        categories: ["funding-data"],
        notes: [
            "Check the free LP coverage endpoint first to see how many " +
            "records match.",
        ],
    },
    endpoint: "/lps",
    request: { method: "GET", path: "/v1/lps" },
    input: {
        schema: {
            queryParams: zLpFilterQueryParams.extend({
                backs_emerging_managers: z.boolean().describe(
                    "true: only LPs that backed an emerging manager. false: " +
                        "only those that have not.",
                ).optional(),
                // vendor-documented default
                limit: z.number().int().min(1).max(25).describe(
                    "LPs to return, 1 credit each.",
                ).default(10),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "limited partners",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.queryParams.limit },
        }),
        evidence: ({ data, utils }) => ({
            counts: { RESULT: utils.json.len(data.output, "$.results") },
        }),
    },
});
