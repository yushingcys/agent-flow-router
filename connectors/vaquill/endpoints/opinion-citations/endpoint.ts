import { defineEndpoint } from "@shared/core";
import {
    pageUsage,
    zCitationsQuery,
    zOpinionPath,
} from "../../schema/case-law.ts";

/** `GET /us/opinions/{opinion_id}/citations`: the graph at opinion level.
 *  1 credit a page. */
export default defineEndpoint({
    meta: {
        displayName: "Get US Opinion Citations",
        summary: "Opinions that cite an opinion, or the opinions it cites.",
        description: "List the opinions that cite one US court opinion (the " +
            "default) or the ones it cites, most mentioned first. Finer " +
            "than the case-level list: it separates what cites the " +
            "majority from what cites a dissent. Each row carries the " +
            "other opinion and its case, the mention count, and the " +
            "strongest treatment on record.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-case-law/opinion-citations-in-either-direction",
        categories: ["legal-research"],
        notes: [
            "A `combined` opinion (the whole decision in one text) answers " +
            "for every opinion of its decision.",
            "A `cited_by` request reads at most 50,000 citations: a page " +
            "past them is a 422, which is not billed.",
        ],
    },
    request: { method: "GET", path: "/us/opinions/{opinion_id}/citations" },
    input: {
        schema: { pathParams: zOpinionPath, queryParams: zCitationsQuery },
    },
    usage: pageUsage(1),
});
