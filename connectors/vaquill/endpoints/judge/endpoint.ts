import { defineEndpoint } from "@shared/core";
import { z } from "zod";
import { recordUsage, zJudgePath } from "../../schema/case-law.ts";

/**
 * `GET /us/judges/{judge_id}`: one judge's profile. 1 credit.
 *
 * `include=stats` (case counts by year, court, role and outcome) is left
 * out: it adds a charge the vendor publishes nowhere, so a run asking for
 * it could not be quoted. The empty strict query is what refuses it: with no
 * schema the engine would pass the parameter through.
 */
export default defineEndpoint({
    meta: {
        displayName: "Get US Judge",
        summary: "One US judge: positions, education and affiliations.",
        description:
            "Get one US judge's profile by id: name parts, dates and " +
            "places of birth and death, positions held with appointing and " +
            "confirmation dates, education, political affiliations, and " +
            "American Bar Association ratings. For the judge's decisions, " +
            "pass the id to the case list or the case search.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-courts-and-judges/get-a-judge",
        categories: ["legal-research"],
        notes: [
            "Read the `...Precision` field beside each date: some are " +
            "known only to the month or year.",
        ],
    },
    request: { method: "GET", path: "/us/judges/{judge_id}" },
    input: {
        schema: {
            pathParams: zJudgePath,
            queryParams: z.object({}).strict(),
        },
    },
    usage: recordUsage(1),
});
