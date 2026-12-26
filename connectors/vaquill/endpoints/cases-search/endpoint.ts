import { defineEndpoint } from "@shared/core";
import { pageUsage } from "../../schema/case-law.ts";
import { zCasesSearchBody } from "./schema/inputs.ts";

/**
 * `POST /us/cases/search`: full-text search over opinion text.
 *
 * 2 credits a page, whatever `limit` or `passages` ask for.
 */
export default defineEndpoint({
    meta: {
        displayName: "Search US Case Law",
        summary: "Full-text search over US federal and state court " +
            "opinions.",
        description:
            "Search the full text of US court opinions, best match first, " +
            "one result per case. Each hit carries the case record " +
            "(caption, court, date, citations), the opinion that matched, " +
            "up to three passages with character offsets, and the id of " +
            "the opinion to read first. Every word must appear in one " +
            "opinion; put an exact phrase in double quotes. Narrow by " +
            "court, state, court system or level, judge, decision date, " +
            "publication status, case name, docket number, or how often " +
            "the case has been cited. To look up a known citation use the " +
            "citation resolver instead.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-case-law/search-us-court-opinions",
        categories: ["legal-research"],
        notes: [
            "The best match can be a dissent. Read `leadOpinionId` for the " +
            "main opinion.",
            "At most the 5,000 best matches can be paged through. " +
            "`poolTruncated: true` means more exist: narrow the query.",
            "`textSearchTimedOut: true` marks a partial answer that is not " +
            "charged. Send the same request again for the full page.",
        ],
    },
    request: { method: "POST", path: "/us/cases/search" },
    input: { schema: { body: zCasesSearchBody } },
    usage: pageUsage(2),
});
