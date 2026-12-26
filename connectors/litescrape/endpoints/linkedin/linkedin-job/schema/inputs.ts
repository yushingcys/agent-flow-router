import { z } from "zod";

/** GET /linkedin/job query (https://litescrape.com/docs/linkedin-job, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zLinkedinJobQuery = z.object({
    job_id: z.string().regex(/^[0-9]{1,20}$/).describe(
        "Numeric LinkedIn job ID from a job listing.",
    ),
}).strict();
