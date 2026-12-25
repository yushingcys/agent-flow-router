import { defineEndpoint } from "@shared/core";
import { pageUsage } from "../../schema/case-law.ts";
import { zCasesListQuery } from "./schema/inputs.ts";

/** `GET /us/cases/list`: cases by court, judge or date. 1 credit a page. */
export default defineEndpoint({
    meta: {
        displayName: "List US Cases",
        summary: "US court decisions by court, state, judge or date.",
        description:
            "List US court decisions with filters and no text query: by " +
            "court, state, judge (as author or panel member), decision " +
            "date window, and publication status, newest or oldest first. " +
            "Each row is the short case record (id, caption, court, date, " +
            "citations, cited-by count). Page with the returned cursor. " +
            "This is how you walk everything a court decided in a period, " +
            "or everything one judge wrote.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-case-law/list-us-court-decisions",
        categories: ["legal-research"],
        notes: [
            "A court id or judge id that names nothing answers 404, which " +
            "is not billed.",
        ],
    },
    request: { method: "GET", path: "/us/cases/list" },
    input: { schema: { queryParams: zCasesListQuery } },
    usage: pageUsage(1),
});
