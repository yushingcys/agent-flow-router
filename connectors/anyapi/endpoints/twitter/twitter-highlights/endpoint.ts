// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Highlights",
        summary:
            "Get the posts an X (Twitter) account has added to the Highlights tab of its profile, newest first, with engagement and media.",
        description:
            "Get the posts an X (Twitter) account has added to the Highlights tab of its profile, newest first, with engagement and media. Highlights are an X Premium feature, so most accounts have none. Follow nextCursor for more.",
        docsUrl: "https://getanyapi.com/api/x-twitter/highlights",
        categories: ["twitter"],
    },
    endpoint: "/twitter.highlights",
    request: { method: "POST", path: "/v1/run/twitter.highlights" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00049 },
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
