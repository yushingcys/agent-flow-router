import { z } from "zod";
import { companyFilterFields } from "../../../schema/common.ts";

/** POST /v2/search/companies/count body (spec
 *  `SearchOrganizationsCountBody`). */
export const zSearchCompaniesCountBody = z.object(companyFilterFields).strict();
