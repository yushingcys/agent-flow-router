// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Polymarket Markets",
        summary:
            "Discover Polymarket prediction markets (question, outcome prices, volume, liquidity, and end dates) by keyword or sorted by activity, as normalized JSON.",
        description:
            "Discover Polymarket prediction markets (question, outcome prices, volume, liquidity, and end dates) by keyword or sorted by activity, as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/polymarket/markets",
        categories: ["prediction-markets"],
    },
    endpoint: "/polymarket.markets",
    request: { method: "POST", path: "/v1/run/polymarket.markets" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.00119 },
            label: "results",
        },
        estimate: ({ data }) => ({
            counts: { RESULT: Math.min(data.input.body.limit ?? 25, 25) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    25,
                ),
            },
        }),
    },
});
