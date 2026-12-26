import { z } from "zod";

const zSlug = z.string().min(1);

export const zJobFamilyPath = z.object({
    jobFamilySlug: zSlug.describe(
        "Job family slug, e.g. software-engineer (from " +
            "/lookup/job-families).",
    ),
}).strict();

/** The free-text search the lookup endpoints share. */
export const zLookupQuery = z.object({
    q: z.string().min(1).describe("Name to search for."),
    limit: z.number().int().min(1).max(15).describe(
        "Maximum results, 1-15.",
    ).optional(),
}).strict();

/** The cohort filters every benchmark endpoint shares. The spec's
 *  `companyValuations` (a list of [min, max] pairs) is carried only on the
 *  POST bodies: the reference does not say how to write it in a query. */
export const benchmarkFields = {
    locationSlugs: z.array(zSlug).describe(
        "Location slugs, e.g. united-states or san-francisco-bay-area (from " +
            "/lookup/locations).",
    ),
    salaryType: z.enum([
        "base_salary",
        "total_compensation",
        "avg_annual_bonus_value",
        "annual_target_bonus_value",
        "avg_annual_stock_grant_value",
        "sign_on_bonus",
        "annualized_sign_on_bonus",
        "tc_first_year",
        "tc_first_year_excl_bonus",
        "total_cash",
        "all_non_equity",
        "years_of_experience",
    ]).describe("Which figure to measure, e.g. total_compensation."),
    timeRange: z.enum([
        "6-12",
        "0-3",
        "0-6",
        "0-9",
        "0-12",
        "0-15",
        "0-18",
        "0-24",
        "0-60",
    ]).describe("Age of the data in months, e.g. 0-12 for the last year."),
    companySlugs: z.array(zSlug).describe(
        "Only these companies, pooled together (from " + "/lookup/companies).",
    ).optional(),
    companyHQLocationSlugs: z.array(zSlug).describe(
        "Only companies headquartered in these locations.",
    ).optional(),
    companySizes: z.array(
        z.enum(["seed", "early", "mid", "large", "enterprise"]),
    ).describe("Only companies of these sizes.").optional(),
    companyRevenues: z.array(z.enum([
        "$0-$1M",
        "$1M-$10M",
        "$10M-$50M",
        "$50M-$100M",
        "$100M-$250M",
        "$250M-$500M",
        "$500M-$1B",
        "$1B-$10B",
        "$10B+",
    ])).describe("Only companies in these estimated annual revenue bands.")
        .optional(),
    fundingStages: z.array(z.enum([
        "pre_seed",
        "seed",
        "series_a",
        "series_b",
        "series_c",
        "series_d",
        "series_e_plus",
        "post_ipo",
    ])).describe("Only companies at these funding stages when they offered.")
        .optional(),
    companyType: z.enum(["public", "private"]).describe(
        "Only publicly traded or only private companies. Omit for all.",
    ).optional(),
    jobTitleSlugs: z.array(zSlug).describe("Only these job title slugs.")
        .optional(),
    focusTagSlug: zSlug.describe("One focus tag slug, e.g. full-stack.")
        .optional(),
    focusTagSlugs: z.array(zSlug).describe(
        "Focus tag slugs, e.g. full-stack and ml-ai.",
    ).optional(),
    focusSubTagSlugs: z.array(zSlug).describe(
        "ML / AI specialization slugs, e.g. pre-training. Only narrows " +
            "records whose focus tag is ml-ai.",
    ).optional(),
    normalizedLevels: z.array(z.enum(["L1", "L2", "L3", "L4", "L5", "L6"]))
        .describe("Only these normalized levels. Omit for every level.")
        .optional(),
    minYoe: z.number().min(0).describe("Minimum years of experience.")
        .optional(),
    maxYoe: z.number().min(0).describe("Maximum years of experience.")
        .optional(),
    compPerspective: z.enum(["offer", "employee"]).describe(
        "offer for new job offers, employee for current employees. Omit for " +
            "both.",
    ).optional(),
    remoteFilter: z.enum(["include", "only", "exclude"]).describe(
        "Remote salaries: include (default), only or exclude.",
    ).optional(),
};

export const zCompanyValuations = z.array(
    z.tuple([z.number(), z.number()]),
).describe(
    "Estimated company valuation at the offer date, in billions of USD: " +
        "[min, max] ranges, OR'd together, e.g. [[10, 50]].",
);
