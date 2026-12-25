import { z } from "zod";

/** GET /workday/jobs query (https://litescrape.com/docs/workday-jobs, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zWorkdayJobsQuery = z.object({
    host: z.string().regex(
        /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.wd[0-9]{1,61}\.myworkdayjobs\.com$/,
    ).describe(
        "Employer's Workday hostname, such as nvidia.wd5.myworkdayjobs.com.",
    ),
    tenant: z.string().regex(/^[a-zA-Z0-9_-]{1,100}$/).describe(
        "Workday employer tenant, such as nvidia.",
    ),
    board: z.string().regex(/^[a-zA-Z0-9_-]{1,100}$/).describe(
        "Career board name, such as NVIDIAExternalCareerSite.",
    ),
    query: z.string().max(300).describe(
        "Job title or keywords; leave empty to list all jobs.",
    ).optional(),
    offset: z.number().int().min(0).max(10000).describe(
        "Number of matching jobs to skip. Default 0.",
    ).optional(),
    limit: z.number().int().min(1).max(20).describe(
        "Maximum jobs per page. Default 20.",
    ).optional(),
}).strict();
