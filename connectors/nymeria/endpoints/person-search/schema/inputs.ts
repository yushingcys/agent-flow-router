import { z } from "zod";

const zRepeatableFilter = (description: string) =>
    z.union([
        z.string().min(1),
        z.array(z.string().min(1)).min(1).max(10),
    ]).optional().describe(
        `${description} Pass a string or up to 10 values (OR-matched).`,
    );

/**
 * GET /v4/person/search query parameters (faithful Nymeria API v4 mirror).
 *
 * Provide at least one of first_name, last_name, name, title, company,
 * location, country, or industry. Matches are exact (case-insensitive);
 * repeatable fields accept up to 10 values serialized as repeated query keys.
 */
export const zNymeriaPersonSearchQueryParams = z.object({
    first_name: z.string().min(1).optional().describe("Person's first name."),
    last_name: z.string().min(1).optional().describe("Person's last name."),
    name: z.string().min(1).optional().describe(
        "Full name (first and last name together).",
    ),
    title: zRepeatableFilter("Exact job title (case-insensitive)."),
    company: zRepeatableFilter("Company name (case-insensitive)."),
    location: zRepeatableFilter(
        "Location string, e.g. 'san francisco, california'.",
    ),
    country: zRepeatableFilter("Country name, e.g. 'united states'."),
    industry: zRepeatableFilter("Industry name, e.g. 'software development'."),
    exclude_title: zRepeatableFilter("Job titles to exclude."),
    exclude_company: zRepeatableFilter("Companies to exclude."),
    exclude_location: zRepeatableFilter("Locations to exclude."),
    exclude_country: zRepeatableFilter("Countries to exclude."),
    exclude_industry: zRepeatableFilter("Industries to exclude."),
    require: z.string().min(1).optional().describe(
        "Comma-separated required contact fields (email, phone, personal-email, professional-email).",
    ),
    filter: z.string().min(1).optional().describe(
        "Comma-separated fields to exclude from output (phone, email, personal-email, professional-email, educational-email, disposable-email).",
    ),
    limit: z.number().int().min(1).max(100).optional().describe(
        "Maximum number of people to return (1-100; vendor default 10). Each returned person consumes 1 credit.",
    ),
    offset: z.number().int().min(0).max(9999).optional().describe(
        "Number of people to skip for pagination (0-9999; vendor default 0).",
    ),
}).strict().describe(
    "Provide at least one search filter (first_name, last_name, name, title, company, location, country, or industry).",
);
