import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zAutocompleteBody } from "../../schema/autocomplete.ts";

const shape = zAutocompleteBody.shape;

/** POST /job/search/autocomplete — suggest valid filter values for job search (FREE). */
export default defineEndpoint({
    meta: {
        displayName: "Suggest Job Filters",
        summary: "List the valid values of a job search filter field (free).",
        description:
            "Autocomplete valid indexed filter values for Crustdata's " +
            "`/job/search` fields (e.g. `job_details.category`, " +
            "`job_details.workplace_type`, `location.country`) before " +
            'running a paid job search. Pass `query: ""` to list the top ' +
            "values sorted by frequency. Free of charge.",
        docsUrl: "https://docs.crustdata.com/docs/api/job-search-autocomplete",
        categories: ["jobs"],
        notes: [
            "Free endpoint — consumes 0 Crustdata credits.",
        ],
    },
    endpoint: "/job/search/autocomplete",
    request: { method: "POST", path: "/job/search/autocomplete" },
    input: {
        schema: {
            body: zAutocompleteBody.extend({
                limit: shape.limit.unwrap().default(20),
            }),
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
