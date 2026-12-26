import { defineEndpoint } from "@shared/core";
import { pageUsage, zJudgePath } from "../../schema/case-law.ts";
import { zJudgeDisclosuresQuery } from "./schema/inputs.ts";

/** `GET /us/judges/{judge_id}/disclosures`: the reports a judge filed. 1
 *  credit a page. */
export default defineEndpoint({
    meta: {
        displayName: "Get US Judge Disclosures",
        summary: "Financial disclosure reports filed by one US judge.",
        description:
            "List the financial disclosure reports one US judge has filed, " +
            "newest year first: the year covered, the kind of report " +
            "(nomination, initial, annual or final), and its page count.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-courts-and-judges/list-a-judges-financial-disclosures",
        categories: ["legal-research"],
        notes: [
            "Report headers only: the line items (investments, gifts, " +
            "positions) and the report files are not served.",
        ],
    },
    request: { method: "GET", path: "/us/judges/{judge_id}/disclosures" },
    input: {
        schema: { pathParams: zJudgePath, queryParams: zJudgeDisclosuresQuery },
    },
    usage: pageUsage(1),
});
