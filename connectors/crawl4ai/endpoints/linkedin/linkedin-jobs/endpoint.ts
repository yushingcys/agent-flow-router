// Mirrors https://api.crawl4ai.com/tools/linkedin-jobs, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    limit: z.number().int().min(1).max(60).describe(
        "`limit` caps the rows (60). Default 25.",
    ).optional(),
    location: z.string().describe(
        "`location` a place or Remote",
    ).optional(),
    posted: z.string().describe(
        "`posted` keeps the last day, week or month",
    ).optional(),
    query: z.string().min(1).describe(
        "`query` is the search",
    ),
    start: z.number().int().describe(
        "`start` is LinkedIn's offset (up to 975). Default 0.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 30.",
    ).optional(),
    with_description: z.boolean().describe(
        "true also reads each job's own page for its whole description, " +
            "seniority, employment type, industries and applicant count: " +
            "one more fetch per job, slower. false = only the search card's " +
            "fields. Default true.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "LinkedIn Jobs",
        summary: "Search LinkedIn job listings by title and place, with full " +
            "descriptions.",
        description:
            "The jobs of LinkedIn's public jobs search, one row per job: " +
            "title, company, location, when it was posted, link, id, salary " +
            "when shown, and from the job's own page the whole description, " +
            "seniority, employment type, industries and the applicant " +
            "count. `query` is the search; `location` a place or Remote; " +
            "`posted` keeps the last day, week or month; `start` is " +
            "LinkedIn's offset (up to 975); `limit` caps the rows (60); " +
            "`with_description` false skips the job pages. A job whose page " +
            "is not read (late or busy) keeps those fields null; the " +
            "warnings name it. Job details may be a saved copy. No login.",
        docsUrl: "https://crawl4ai.com/tools/linkedin-jobs",
        categories: ["linkedin", "jobs"],
        notes: [
            "Rows carry: title, company, location, posted, posted_on, url, " +
            "job_id, salary, description, seniority, employment_type, " +
            "industries, applicants, applicants_count.",
            "Cost in credits ($0.001 each): 1 credit a run, plus 0.5 per " +
            "job page fetched (with_description, on by default).",
        ],
    },
    endpoint: "/linkedin/jobs",
    request: { method: "POST", path: "/tools/linkedin-jobs" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(25),
                with_description: zBody.shape.with_description.unwrap().default(
                    true,
                ),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 *
                        (1 +
                            (data.input.body.with_description
                                ? 0.5 * data.input.body.limit
                                : 0)),
                ),
            },
        }),
    },
});
