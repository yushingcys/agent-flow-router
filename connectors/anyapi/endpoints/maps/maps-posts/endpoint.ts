// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Maps Posts",
        summary:
            "Get the posts, offers and events a business has published on its Google Maps profile, newest first, by place ID: text, title, date, images, offer or event dates and the call-to-action link, a page ...",
        description:
            "Get the posts, offers and events a business has published on its Google Maps profile, newest first, by place ID: text, title, date, images, offer or event dates and the call-to-action link, a page at a time.",
        docsUrl: "https://getanyapi.com/api/maps/posts",
        categories: ["maps"],
    },
    endpoint: "/maps.posts",
    request: { method: "POST", path: "/v1/run/maps.posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00045 },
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
