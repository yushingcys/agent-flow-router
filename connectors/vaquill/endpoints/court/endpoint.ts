import { defineEndpoint, UsageModelKind } from "@shared/core";
import { z } from "zod";
import { zCourtId } from "../../schema/case-law.ts";
import { zCourtQuery } from "./schema/inputs.ts";

/** `GET /us/courts/{court_id}`: one court. FREE. */
export default defineEndpoint({
    meta: {
        displayName: "Get US Court",
        summary: "One US court by its id, and what is held for it. Free.",
        description:
            "Get one US court by id: name, citation abbreviation, system, " +
            "level, state, the court above it, website, start and end " +
            "dates, whether it still sits, and its federal filing codes " +
            "where known. Ask for coverage to see how many of its " +
            "decisions are held and through what date.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-courts-and-judges/get-a-us-court",
        categories: ["legal-research"],
    },
    request: { method: "GET", path: "/us/courts/{court_id}" },
    input: {
        schema: {
            pathParams: z.object({ court_id: zCourtId }).strict(),
            queryParams: zCourtQuery,
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
