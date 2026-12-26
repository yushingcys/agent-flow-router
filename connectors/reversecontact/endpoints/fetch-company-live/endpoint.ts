import { defineEndpoint, UsageModelKind } from "@shared/core";
import { taskLifecycle } from "../../lifecycle.ts";
import { zCompanyRef } from "../../schema/common.ts";

/** POST /v2/fetch/companies/live - a company read from LinkedIn now. */
export default defineEndpoint({
    meta: {
        displayName: "Refresh Company",
        summary: "Fetch a company's LinkedIn company page live.",
        description:
            "Read a company's LinkedIn company page at the time of the " +
            "request, by LinkedIn URL or Reverse Contact id, and return " +
            "the fresh full profile at data.result. Use it when saved " +
            "data from /v2/fetch/companies is too old.",
        docsUrl: "https://docs.reversecontact.com/endpoints/fetch-company-live",
        categories: ["company-enrichment", "linkedin"],
        notes: [
            "3 credits per read, kept when the company does not exist: " +
            "that answer is a 200 with data.errorCode company-not-found " +
            "and no result.",
            "Usually under 15 seconds, but the vendor gives no upper " +
            "bound: it can take tens of minutes.",
        ],
    },
    request: { method: "POST", path: "/v2/fetch/companies/live" },
    input: { schema: { body: zCompanyRef } },
    lifecycle: taskLifecycle,
    timeouts: { runMs: 900_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "live read",
            consumes: { credit: "default", amount: 3 },
        },
    },
});
