import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { batchEvidence } from "../../schema/case-law.ts";
import { zOpinionsBatchBody } from "./schema/inputs.ts";

/**
 * `POST /us/opinions/batch`: the text of up to 20 opinions in one call.
 *
 * 2 credits PER OPINION SERVED. Ids under `notFound`, `bodyUnavailable` and
 * `deferred` (past the 2,000,000 character ceiling) are not charged.
 */
export default defineEndpoint({
    meta: {
        displayName: "Get US Opinion Texts (Batch)",
        summary: "Full text of up to 20 US court opinions in one call.",
        description:
            "Fetch the full text of up to 20 US court opinions by id, as " +
            "HTML or plain text, in the order sent. Charged per opinion " +
            "returned: ids that match nothing are listed in `notFound`, " +
            "opinions with no text in `bodyUnavailable`, and neither is " +
            "charged. One answer holds at most 2,000,000 characters; " +
            "opinions past that are listed in `deferred` for a second " +
            "call.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-case-law/get-the-text-of-several-opinions",
        categories: ["legal-research"],
        notes: [
            "The cap is 20 DISTINCT ids, applied after duplicates " +
            "collapse.",
        ],
    },
    request: { method: "POST", path: "/us/opinions/batch" },
    input: { schema: { body: zOpinionsBatchBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 2 },
            label: "opinions",
        },
        /** DISTINCT ids, which is what the vendor prices. A batch with
         *  misses settles below this, never above. */
        estimate: ({ data }) => {
            const ids = data.input.body.opinionIds;
            return {
                counts: {
                    RESULT: ids.filter((id, at) => ids.indexOf(id) === at)
                        .length,
                },
            };
        },
        evidence: batchEvidence,
    },
});
