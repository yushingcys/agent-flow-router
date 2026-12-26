import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /employment/jobs */
export default defineEndpoint({
    meta: {
        displayName: "Track Open Job Counts",
        summary:
            "Track how many open LinkedIn job postings a company has each day.",
        description: "A daily hiring signal for a listed company.",
        categories: ["equities", "jobs"],
        notes: ["A missing day is a collection gap, not a hiring freeze."],
    },
    request: { method: "GET", path: "/employment/jobs" },
    input: { schema: { queryParams: zQueryParams } },
});
