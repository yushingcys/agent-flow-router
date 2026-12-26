import { defineEndpoint } from "@shared/core";
import { zBody, zQueryParams } from "./schema/inputs.ts";

/** POST /episodes/bulk */
export default defineEndpoint({
    meta: {
        displayName: "Get Episodes in Bulk",
        summary:
            "Fetch up to 250 podcast episodes by id in one call, transcripts " +
            "included.",
        description:
            "One call counts as one Podscan request, whatever the number of " +
            "ids. `invalid_ids` and `not_found_ids` report the ids that did not " +
            "resolve.",
        categories: ["podcasts"],
        notes: ["With word_level_timestamps a call takes at most 25 ids."],
    },
    request: { method: "POST", path: "/episodes/bulk" },
    input: { schema: { queryParams: zQueryParams, body: zBody } },
});
