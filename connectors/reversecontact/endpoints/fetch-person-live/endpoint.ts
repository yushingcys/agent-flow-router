import { defineEndpoint, UsageModelKind } from "@shared/core";
import { taskLifecycle } from "../../lifecycle.ts";
import { zPersonRef } from "../../schema/common.ts";

/** POST /v2/fetch/persons/live - a person read from LinkedIn now. */
export default defineEndpoint({
    meta: {
        displayName: "Refresh Person",
        summary: "Fetch a person's LinkedIn profile live.",
        description:
            "Read a person's LinkedIn profile at the time of the request, " +
            "by LinkedIn URL or Reverse Contact id, and return the fresh " +
            "full profile at data.result. Use it when saved data from " +
            "/v2/fetch/persons is too old.",
        docsUrl: "https://docs.reversecontact.com/endpoints/fetch-profile-live",
        categories: ["people-enrichment", "linkedin"],
        notes: [
            "3 credits per read, kept when the person does not exist: " +
            "that answer is a 200 with data.errorCode person-not-found " +
            "and no result.",
            "Usually under 15 seconds, but the vendor gives no upper " +
            "bound: it can take tens of minutes.",
        ],
    },
    request: { method: "POST", path: "/v2/fetch/persons/live" },
    input: { schema: { body: zPersonRef } },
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
