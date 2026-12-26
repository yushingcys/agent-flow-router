import { defineEndpoint } from "@shared/core";
import { pageUsage } from "../../schema/case-law.ts";
import { zOralArgumentsListQuery } from "./schema/inputs.ts";

/** `GET /us/oral-arguments/list`: arguments by court, docket or date. 1
 *  credit a page. */
export default defineEndpoint({
    meta: {
        displayName: "List US Oral Arguments",
        summary: "US court oral arguments by court, docket or date.",
        description:
            "List US court oral arguments, newest first, by court, docket " +
            "or date argued. Each row gives the caption, court, docket " +
            "number, date, length, the judges who heard it, whether a " +
            "recording or transcript is held, and the court's own link to " +
            "it where one is known.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-courts-and-judges/list-oral-arguments",
        categories: ["legal-research"],
    },
    request: { method: "GET", path: "/us/oral-arguments/list" },
    input: { schema: { queryParams: zOralArgumentsListQuery } },
    usage: pageUsage(1),
});
