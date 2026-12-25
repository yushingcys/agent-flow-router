import { z } from "zod";

/** GET /v1/api/lookup/companies query. */
export const zLookupCompaniesQuery = z.object({
    q: z.string().min(1).describe("Company name, e.g. Google."),
}).strict();
