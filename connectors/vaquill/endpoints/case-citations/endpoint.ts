import { defineEndpoint } from "@shared/core";
import {
    pageUsage,
    zCasePath,
    zCitationsQuery,
} from "../../schema/case-law.ts";

/** `GET /us/cases/{case_id}/citations`: the graph, either way. 1 credit a
 *  page. */
export default defineEndpoint({
    meta: {
        displayName: "Get US Case Citations",
        summary: "Cases that cite a case, or the cases it cites.",
        description:
            "List the decisions that cite a US court case (the default) or " +
            "the ones it cites, most mentioned first. Each row carries the " +
            "other case, how many times it is mentioned, and the strongest " +
            "treatment on record, such as followed, distinguished or " +
            "overruled, with its confidence. Filter by treatment or by " +
            "kind (negative, caution, neutral).",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-case-law/case-citations-in-either-direction",
        categories: ["legal-research"],
        notes: [
            "A null `treatment` means none is recorded for that pair, not " +
            "that the citation is neutral.",
            "The list for a landmark case can time out with a 503, which " +
            "is not billed. Retry after a few seconds.",
        ],
    },
    request: { method: "GET", path: "/us/cases/{case_id}/citations" },
    input: { schema: { pathParams: zCasePath, queryParams: zCitationsQuery } },
    usage: pageUsage(1),
});
