import { z } from "zod";
import {
    companyFilterFields,
    zCursor,
    zPerPage,
} from "../../../schema/common.ts";

/** POST /v2/search/companies body (spec `SearchOrganizationsBody`). */
export const zSearchCompaniesBody = z.object({
    ...companyFilterFields,
    cursor: zCursor.optional(),
    perPage: zPerPage.optional(),
}).strict();
