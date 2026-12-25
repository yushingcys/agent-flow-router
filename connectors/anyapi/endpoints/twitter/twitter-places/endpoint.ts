// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Place Search",
        summary:
            "Search X (Twitter) places by name: the cities, regions, countries and points of interest X tags posts with, each with its place id, full name, type, country and center coordinates.",
        description:
            "Search X (Twitter) places by name: the cities, regions, countries and points of interest X tags posts with, each with its place id, full name, type, country and center coordinates.",
        docsUrl: "https://getanyapi.com/api/x-twitter/places",
        categories: ["twitter"],
    },
    endpoint: "/twitter.places",
    request: { method: "POST", path: "/v1/run/twitter.places" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.0001 },
                    label: "base fee",
                },
                results: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.0001 },
                    label: "results",
                },
            },
        },
        estimate: ({ data }) => ({ counts: { results: 20 } }),
        evidence: ({ data, utils }) => ({
            counts: {
                results: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    20,
                ),
            },
        }),
    },
});
