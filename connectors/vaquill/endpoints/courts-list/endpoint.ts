import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zCourtsListQuery } from "./schema/inputs.ts";

/** `GET /us/courts`: the court directory. FREE. */
export default defineEndpoint({
    meta: {
        displayName: "List US Courts",
        summary: "US courts with their ids, level, system and state. Free.",
        description:
            "List US courts: federal, state, territorial, tribal and " +
            "military. Each row gives the court id the other case-law " +
            "endpoints filter on, the name and citation abbreviation, the " +
            "level, the state, the court above it, and whether it still " +
            "sits. Search by name, narrow by state, level or system, and " +
            "ask for coverage to see how many decisions are held and " +
            "through what date. Free, and worth calling first.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-courts-and-judges/list-us-courts",
        categories: ["legal-research"],
    },
    request: { method: "GET", path: "/us/courts" },
    input: { schema: { queryParams: zCourtsListQuery } },
    usage: { model: { kind: UsageModelKind.FREE } },
});
