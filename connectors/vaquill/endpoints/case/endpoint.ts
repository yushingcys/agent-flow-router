import { defineEndpoint } from "@shared/core";
import { recordUsage, zCasePath } from "../../schema/case-law.ts";

/** `GET /us/cases/{case_id}`: one case record. 1 credit. */
export default defineEndpoint({
    meta: {
        displayName: "Get US Case",
        summary: "One US court case: court, dates, judges, citations and " +
            "opinions.",
        description:
            "Get one US court case by id: caption, court, decision date, " +
            "docket number, publication status, reporter citations, the " +
            "judges who sat, how often it has been cited, and the list of " +
            "its opinions with their ids. The opinion text is a separate " +
            "call.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-case-law/get-a-us-court-decision",
        categories: ["legal-research"],
        notes: [
            "An unknown id answers 404 and a withdrawn case 410. Neither " +
            "is billed.",
        ],
    },
    request: { method: "GET", path: "/us/cases/{case_id}" },
    input: { schema: { pathParams: zCasePath } },
    usage: recordUsage(1),
});
