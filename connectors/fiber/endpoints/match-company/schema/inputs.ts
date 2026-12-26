import { z } from "zod";
import { zIdentifier, zLocation, zValue } from "../../../schema/common.ts";

/** POST /v1/kitchen-sink/company body (spec `kitchenSinkCompany`). */
export const zMatchCompanyBody = z.object({
    companyIdentifier: zIdentifier([
        "linkedinSlug",
        "linkedinUrl",
        "linkedinOrgID",
    ]).describe(
        "LinkedIn identifier of the company. The most accurate and " +
            "fastest match.",
    ).optional(),
    companyName: zValue("Company name. All words must match.").optional(),
    companyDomain: zValue(
        "Company domain. A leading https:// or www is stripped; " +
            "subdomains and paths are kept.",
    ).optional(),
    companyLocation: zLocation.describe(
        "Headquarters location, to disambiguate similar names or " + "domains.",
    ).optional(),
    numCompanies: z.number().int().min(1).max(10).describe(
        "Maximum companies to return, best match first (vendor " +
            "default 1). Each one is billed.",
    ).optional(),
}).strict();
