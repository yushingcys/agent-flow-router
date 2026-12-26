import { defineEndpoint } from "@shared/core";
import { pageUsage } from "../../schema/case-law.ts";
import { zCasesChangesQuery } from "./schema/inputs.ts";

/** `GET /us/cases/changes`: the sync feed. 1 credit a page. */
export default defineEndpoint({
    meta: {
        displayName: "List US Case Changes",
        summary: "US court cases added, changed or removed since a moment.",
        description:
            "List the cases added, changed or removed after a moment, " +
            "oldest change first, so a local copy can be kept in step. " +
            "Each row says whether to fetch the case again (`upsert`) or " +
            "drop it (`removed`). Narrow to one court, page with the " +
            "returned cursor, and start the next run from the `asOf` the " +
            "last page reports.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-case-law/cases-added-or-changed-since-a-moment",
        categories: ["legal-research"],
        notes: [
            "Start from a recent moment. The whole feed runs to more than " +
            "100,000 pages and returns ids only.",
            "The feed trails real time by about five minutes.",
        ],
    },
    request: { method: "GET", path: "/us/cases/changes" },
    input: { schema: { queryParams: zCasesChangesQuery } },
    usage: pageUsage(1),
});
