import { defineEndpoint } from "@shared/core";
import { pageUsage, zCasePath } from "../../schema/case-law.ts";
import { zCaseParentheticalsQuery } from "./schema/inputs.ts";

/** `GET /us/cases/{case_id}/parentheticals`: how later courts sum the case
 *  up. 1 credit a page. */
export default defineEndpoint({
    meta: {
        displayName: "Get US Case Parentheticals",
        summary: "How later decisions sum up a case in a parenthetical.",
        description:
            "List the parentheticals later decisions wrote about a US " +
            'court case, such as "(holding that the statute applies to ' +
            'tenants)", best scored first. Each row gives the text, the ' +
            "decision and opinion that wrote it, and which opinion of this " +
            "case it describes. A quick way to see what courts say a case " +
            "stands for.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-case-law/parentheticals-describing-a-decision",
        categories: ["legal-research"],
    },
    request: { method: "GET", path: "/us/cases/{case_id}/parentheticals" },
    input: {
        schema: {
            pathParams: zCasePath,
            queryParams: zCaseParentheticalsQuery,
        },
    },
    usage: pageUsage(1),
});
