import { defineEndpoint } from "@shared/core";
import { pageUsage } from "../../schema/case-law.ts";
import { zJudgesListQuery } from "./schema/inputs.ts";

/** `GET /us/judges`: judges by name, court or active status. 1 credit a
 *  page. */
export default defineEndpoint({
    meta: {
        displayName: "Search US Judges",
        summary: "US judges by name, court or active status.",
        description:
            "Find US judges by words of their name, by a court they sit or " +
            "have sat on, or by whether they are active. Each row gives " +
            "the judge id, name parts, dates of birth and death, whether " +
            "they still sit, and the courts they have sat on. The id feeds " +
            "the judge profile, the disclosures, and the case list and " +
            "search filters.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-courts-and-judges/list-and-search-judges",
        categories: ["legal-research"],
    },
    request: { method: "GET", path: "/us/judges" },
    input: { schema: { queryParams: zJudgesListQuery } },
    usage: pageUsage(1),
});
