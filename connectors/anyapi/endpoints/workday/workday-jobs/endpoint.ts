// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Workday Jobs",
        summary:
            "List the open job postings on one company's Workday careers site, with title, location, link and how long ago each was posted, up to 20 per page.",
        description:
            "List the open job postings on one company's Workday careers site, with title, location, link and how long ago each was posted, up to 20 per page.",
        docsUrl: "https://getanyapi.com/api/workday/jobs",
        categories: ["jobs"],
    },
    endpoint: "/workday.jobs",
    request: { method: "POST", path: "/v1/run/workday.jobs" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0008 },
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
