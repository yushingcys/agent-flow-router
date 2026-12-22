import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFundChangesQueryParams } from "./schema/inputs.ts";

/** GET /v1/changes - funds created, closed or updated since a time.
 *  BILLING: 1 credit per call that returns rows; an empty or unchanged
 *  poll is free, so the line counts 1 or 0. */
export default defineEndpoint({
    meta: {
        displayName: "Track Fund Changes",
        summary:
            "List venture funds that were added, closed or updated since a time.",
        description: "Follow new fund closes without re-running a search. " +
            "Returns the funds that changed, what changed and, for closes, " +
            "the type, date, amount and source URL. Pass back `next_since` " +
            "and `etag` on the next poll.",
        docsUrl: "https://fundmomentum.vc/openapi.json",
        categories: ["funding-data"],
        notes: ["Polls that return no changes are free."],
    },
    endpoint: "/changes",
    request: { method: "GET", path: "/v1/changes" },
    input: { schema: { queryParams: zFundChangesQueryParams } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "polls with changes",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: () => ({ counts: { CREDIT: 1 } }),
        evidence: ({ data, utils }) => ({
            counts: {
                CREDIT:
                    (utils.json.optionalLen(data.output, "$.changes") ?? 0) > 0
                        ? 1
                        : 0,
            },
        }),
    },
});
