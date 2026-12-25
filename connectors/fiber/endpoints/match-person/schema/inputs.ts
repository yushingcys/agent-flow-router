import { z } from "zod";
import {
    zDetailedEducation,
    zDetailedWorkExperience,
    zIdentifier,
    zLocation,
    zLooseValue,
    zValue,
} from "../../../schema/common.ts";

/** POST /v1/kitchen-sink/person body (spec `KitchenSinkProfile`). */
export const zMatchPersonBody = z.object({
    profileIdentifier: zIdentifier([
        "linkedinSlug",
        "linkedinUrl",
        "userID",
        "crunchbaseSlug",
    ]).describe(
        "LinkedIn slug, URL or user id, or Crunchbase person slug or " +
            "URL. The most accurate match.",
    ).optional(),
    emailAddress: z.string().email().describe(
        "Email address. Second-best accuracy after profileIdentifier.",
    ).optional(),
    personName: zLooseValue(
        "First and/or last name, as written on LinkedIn.",
        "true allows partial and out-of-order matches; false (default) only exact full names.",
    ).describe("Best used with a company.").optional(),
    jobTitle: zValue("Job title.").optional(),
    linkedinHeadline: zLooseValue(
        "Headline, the first line of the LinkedIn profile.",
        "true allows extra words between the terms; false (default) needs the exact phrase.",
    ).optional(),
    companyIdentifier: zIdentifier([
        "linkedinSlug",
        "linkedinUrl",
        "linkedinOrgID",
    ]).describe("LinkedIn identifier of the current company.").optional(),
    companyName: zValue("Name of the current company.").optional(),
    companyDomain: zValue("Domain of the current company, e.g. fiber.ai.")
        .optional(),
    forceCompanyMatch: z.boolean().describe(
        "Require that the match works at the given company. Otherwise " +
            "people who match by name but work elsewhere may be returned.",
    ).optional(),
    schoolIdentifier: zIdentifier([
        "linkedinOrgID",
        "linkedinUrl",
        "linkedinSlug",
    ]).describe("LinkedIn identifier of a school attended.").optional(),
    schoolName: zValue("Name of a school attended.").optional(),
    schoolDomain: zValue("Domain of a school attended.").optional(),
    profileLocation: zLocation.describe("Location of the person.").optional(),
    numProfiles: z.number().int().min(1).max(10).describe(
        "Maximum people to return, best match first (vendor default " +
            "1). Each one is billed.",
    ).optional(),
    liveFetch: z.boolean().describe(
        "Read the profile from LinkedIn now, for the freshest data or " +
            "people not yet in the database. Costs 2 more credits.",
    ).optional(),
    fuzzySearch: z.boolean().describe(
        "Fuzzy name matching, for when the spelling is uncertain.",
    ).optional(),
    thoroughness: z.enum(["low", "high"]).describe(
        "high (default) searches longer to recover more matches; low " +
            "returns faster.",
    ).optional(),
    getDetailedEducation: zDetailedEducation.optional(),
    getDetailedWorkExperience: zDetailedWorkExperience.optional(),
}).strict();
