// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Profile Search with Contact",
        summary:
            "Search public Instagram profiles by a word in their username or display name and get each account's country, the month it joined, and the public email and phone number it lists.",
        description:
            "Search public Instagram profiles by a word in their username or display name and get each account's country, the month it joined, and the public email and phone number it lists. Charged per profile that comes back with those details.",
        docsUrl: "https://getanyapi.com/api/instagram/search-profiles-contact",
        categories: ["instagram"],
    },
    endpoint: "/instagram.search_profiles_contact",
    request: {
        method: "POST",
        path: "/v1/run/instagram.search_profiles_contact",
    },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(8),
            }),
            queryParams: zQuery,
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                pages: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.PAGE,
                    consumes: { credit: "default", amount: 0.0032 },
                    label: "pages",
                },
                profiles: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.0064 },
                    label: "profiles",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: {
                pages: data.input.body.pages ?? 1,
                profiles: Math.min(data.input.body.limit, 12) *
                    (data.input.body.pages ?? 1),
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                pages: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
                profiles: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    12 * (data.input.body.pages ?? 1),
                ),
            },
        }),
    },
});
