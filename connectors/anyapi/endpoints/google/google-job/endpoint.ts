// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Job",
        summary:
            "Fetch one Google Jobs listing by the listingToken that google.jobs returns: title, company, location, the site it was found on, the description, apply links on every board that carries it, the post...",
        description:
            "Fetch one Google Jobs listing by the listingToken that google.jobs returns: title, company, location, the site it was found on, the description, apply links on every board that carries it, the posting details Google shows (posted, pay, job type, benefits), and the employer's ratings on review sites such as Glassdoor and Indeed when Google shows them. The description is usually the full text. When the search was served by a backup source, it is the text the search gave, without ratings.",
        docsUrl: "https://getanyapi.com/api/google/job",
        categories: ["jobs"],
    },
    endpoint: "/google.job",
    request: { method: "POST", path: "/v1/run/google.job" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
