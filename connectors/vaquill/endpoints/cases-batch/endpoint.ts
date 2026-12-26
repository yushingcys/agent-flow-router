import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { batchEvidence } from "../../schema/case-law.ts";
import { zCasesBatchBody } from "./schema/inputs.ts";

/**
 * `POST /us/cases/batch`: up to 50 case records in one call.
 *
 * 1 credit PER CASE SERVED: duplicates collapse, and an id that matches no
 * case is listed in `notFound` and not charged.
 */
export default defineEndpoint({
    meta: {
        displayName: "Get US Cases (Batch)",
        summary: "Records of up to 50 US court cases in one call.",
        description:
            "Fetch the full records of up to 50 US court cases by id: " +
            "court, dates, parties, publication status, citations, judges, " +
            "and the list of opinions with their ids. The batch form of " +
            "the single-case lookup, and the natural follow-up to a search " +
            "or a citation resolve. Ids that match no case come back in " +
            "`notFound` and are not charged.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-case-law/get-several-us-court-decisions",
        categories: ["legal-research"],
        notes: [
            "The cap is 50 DISTINCT ids, applied after duplicates " +
            "collapse.",
        ],
    },
    request: { method: "POST", path: "/us/cases/batch" },
    input: { schema: { body: zCasesBatchBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 1 },
            label: "cases",
        },
        /** DISTINCT ids, which is what the vendor prices. A batch with
         *  misses settles below this, never above. */
        estimate: ({ data }) => {
            const ids = data.input.body.caseIds;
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
