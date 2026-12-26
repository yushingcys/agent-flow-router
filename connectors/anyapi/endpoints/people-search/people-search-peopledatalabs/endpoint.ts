// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI People Search - People Data Labs",
        summary:
            "Search People Data Labs' person dataset with SQL or an Elasticsearch query.",
        description:
            "Search People Data Labs' person dataset with SQL or an Elasticsearch query. Results carry the professional and firmographic record plus availability flags for contact data; pull the actual email and phone with Person Enrichment - People Data Labs. Billed per profile returned.",
        docsUrl: "https://getanyapi.com/api/people-search/peopledatalabs",
        categories: ["people-enrichment"],
        notes: ["Send at least one of: sql, query."],
    },
    endpoint: "/people_search.peopledatalabs",
    request: { method: "POST", path: "/v1/run/people_search.peopledatalabs" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(10),
            }),
            queryParams: zQuery,
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.168 },
            label: "results",
        },
        estimate: ({ data }) => ({
            counts: { RESULT: Math.min(data.input.body.limit, 59) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    59,
                ),
            },
        }),
    },
});
