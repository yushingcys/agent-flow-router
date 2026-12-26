import { z } from "zod";

/** GET /v1/api/competitive-intel/companies/{companySlug}/dossier path. */
export const zDossierPath = z.object({
    companySlug: z.string().min(1).describe(
        "Company slug, e.g. google (from /lookup/companies).",
    ),
}).strict();
