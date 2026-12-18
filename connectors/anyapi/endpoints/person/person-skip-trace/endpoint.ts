// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Skip Trace",
        summary:
            "Skip-trace a person in the US by name, address, phone, or email and get back identity, address, and contact records in normalized JSON.",
        description:
            "Skip-trace a person in the US by name, address, phone, or email and get back identity, address, and contact records in normalized JSON.",
        docsUrl: "https://getanyapi.com/api/person/skip-trace",
        categories: ["people-enrichment"],
    },
    endpoint: "/person.skip_trace",
    request: { method: "POST", path: "/v1/run/person.skip_trace" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.0077 },
            label: "results",
        },
        estimate: ({ data }) => ({ counts: { RESULT: 1 } }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    1,
                ),
            },
        }),
    },
});
