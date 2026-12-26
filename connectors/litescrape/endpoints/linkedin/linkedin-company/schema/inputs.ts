import { z } from "zod";

/** GET /linkedin/company query (https://litescrape.com/docs/linkedin-company, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zLinkedinCompanyQuery = z.object({
    company: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]{0,99}$/).describe(
        "Company slug from its LinkedIn URL, such as microsoft.",
    ),
}).strict();
