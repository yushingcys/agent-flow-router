// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Play Publisher Apps",
        summary:
            "List a developer's Android apps on the US Google Play Store in English by numeric publisher ID.",
        description:
            "List a developer's Android apps on the US Google Play Store in English by numeric publisher ID. Get package names, ratings, installs, prices and screenshots, one page at a time.",
        docsUrl: "https://getanyapi.com/api/playstore/publisher-apps",
        categories: ["app-stores"],
    },
    endpoint: "/playstore.publisher_apps",
    request: { method: "POST", path: "/v1/run/playstore.publisher_apps" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0012 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});
