import { defineEndpoint } from "@shared/core";
import { z } from "zod";
import { recordUsage, zDocketId } from "../../schema/case-law.ts";

/** `GET /us/dockets/{docket_id}`: one docket. 1 credit. */
export default defineEndpoint({
    meta: {
        displayName: "Get US Docket",
        summary: "One US court docket and the cases decided in it.",
        description:
            "Get one US court docket by id: court, docket number, caption, " +
            "filing, argument and termination dates, assigned and referred " +
            "judges, cause, nature of suit, jury demand, and the ids of " +
            "the decisions issued on it and of its oral arguments.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-courts-and-judges/get-a-docket",
        categories: ["legal-research"],
        notes: [
            "An unknown id answers 404 and a docket carrying a withdrawn " +
            "case 410. Neither is billed.",
        ],
    },
    request: { method: "GET", path: "/us/dockets/{docket_id}" },
    input: {
        schema: { pathParams: z.object({ docket_id: zDocketId }).strict() },
    },
    usage: recordUsage(1),
});
