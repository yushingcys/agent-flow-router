import { defineEndpoint } from "@shared/core";
import { pageUsage, zCasePath } from "../../schema/case-law.ts";
import { zCaseStatutesQuery } from "./schema/inputs.ts";

/** `GET /us/cases/{case_id}/statutes`: the law a case relies on. 1 credit a
 *  page. */
export default defineEndpoint({
    meta: {
        displayName: "Get Statutes Cited by a US Case",
        summary: "Statutes, regulations and rules a US court case cites.",
        description:
            "List the statutes, regulations, constitutional provisions and " +
            "court rules a US court case cites, most mentioned first: the " +
            "normalized citation, the pinpoints as printed, how often it " +
            "is mentioned, and, where it resolved to exactly one section, " +
            "the `actId` that the statute endpoints take.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-case-law/statutes-cited-by-a-case",
        categories: ["legal-research"],
        notes: [
            "Read `coverage.complete`: false means the case has not been " +
            "fully checked, so an empty list is not an answer yet.",
        ],
    },
    request: { method: "GET", path: "/us/cases/{case_id}/statutes" },
    input: {
        schema: { pathParams: zCasePath, queryParams: zCaseStatutesQuery },
    },
    usage: pageUsage(1),
});
