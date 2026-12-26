import { defineEndpoint } from "@shared/core";
import { pageUsage } from "../../schema/case-law.ts";
import { zDocketsListQuery } from "./schema/inputs.ts";

/** `GET /us/dockets/list`: dockets by court, number, party, date or judge.
 *  2 credits a page, twice the other lists. */
export default defineEndpoint({
    meta: {
        displayName: "Search US Dockets",
        summary: "US court dockets by court, number, party, date or judge.",
        description:
            "Find US court dockets by court, docket number, words of the " +
            "caption (party names), filing window, nature of suit, cause " +
            "of action, assigned judge, basis of jurisdiction, the court " +
            "appealed from, or termination. Each row gives the docket id, " +
            "court, number, caption, filing and termination dates, " +
            "assigned judge, and nature of suit.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-courts-and-judges/list-and-search-dockets",
        categories: ["legal-research"],
        notes: [
            "Docket entries and filed documents are not held, only the " +
            "docket record.",
            "`terminated: false` means no termination date is held, which " +
            "does not prove the docket is open.",
        ],
    },
    request: { method: "GET", path: "/us/dockets/list" },
    input: { schema: { queryParams: zDocketsListQuery } },
    usage: pageUsage(2),
});
