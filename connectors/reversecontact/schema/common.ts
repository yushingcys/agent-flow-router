import { z } from "zod";

/**
 * Fragments shared by several Reverse Contact endpoints. The vendor's docs
 * write "Social URL" for a LinkedIn URL (its own site and response fields,
 * e.g. `linkedinUrl`, say LinkedIn).
 */
export const zPersonUrl = z.string().min(1).describe(
    "Public LinkedIn profile URL, e.g. " +
        "https://www.linkedin.com/in/janedoe.",
);
export const zPersonId = z.string().regex(/^prs_[A-Za-z0-9]+$/).describe(
    "Reverse Contact person id (prs_...), the `id` of any person this " +
        "provider returns.",
);
export const zCompanyUrl = z.string().min(1).describe(
    "Public LinkedIn company URL, e.g. " +
        "https://www.linkedin.com/company/acme-corp.",
);
export const zCompanyId = z.string().min(1).describe(
    "Reverse Contact company id (com_...), the `id` of any company this " +
        "provider returns.",
);

/** Exactly one of url | id (`id` wins upstream when both are sent). */
export const zPersonRef = z.union([
    z.object({ url: zPersonUrl }).strict(),
    z.object({ id: zPersonId }).strict(),
]).describe("Exactly one of url or id.");
export const zCompanyRef = z.union([
    z.object({ url: zCompanyUrl }).strict(),
    z.object({ id: zCompanyId }).strict(),
]).describe("Exactly one of url or id.");

const zFullName = z.string().min(1).describe("Full name, e.g. Jane Doe.");
const zFirstName = z.string().min(1).describe("First name.");
const zLastName = z.string().min(1).describe("Last name.");
const zCompanyDomain = z.string().min(1).describe(
    "Company domain, e.g. acme.com.",
);

/** The contact finders' four accepted ways to name a person. */
export const contactRefShapes = [
    { url: zPersonUrl },
    { id: zPersonId },
    { fullName: zFullName, companyDomain: zCompanyDomain },
    {
        firstName: zFirstName,
        lastName: zLastName,
        companyDomain: zCompanyDomain,
    },
] as const;
export const CONTACT_REF_DESCRIPTION =
    "Identify the person by exactly one of: url; id; fullName + " +
    "companyDomain; firstName + lastName + companyDomain.";

export const zPerPage = z.number().int().min(1).max(100).describe(
    "Results per page, 1-100 (vendor default 25). Each result is " + "billed.",
);
export const zCursor = z.string().min(1).describe(
    "Opaque cursor from data.metadata.nextCursor of the previous page. Send " +
        "it with the same search: it only works with the filters that " +
        "produced it.",
);

const zText = z.string().min(1);
/** One value, or a list matched as OR. */
const oneOrMany = <T extends z.ZodType>(item: T) =>
    z.union([item, z.array(item)]);
const range = (what: string, max: number) =>
    z.object({
        min: z.number().int().min(0).max(max).describe(
            "Minimum " + what + ", inclusive.",
        ).optional(),
        max: z.number().int().min(0).max(max).describe(
            "Maximum " + what + ", inclusive.",
        ).optional(),
    }).strict();

const MAX_COUNT = 1_000_000_000;
const INDUSTRY = "Exact name from the vendor's industry taxonomy (490 " +
    "values, e.g. Software Development); look values up with the free " +
    "available-fields or auto-completion-fields endpoints.";
const SUB_FUNCTION = "Exact sub-function from the vendor's position " +
    "taxonomy (386 values, e.g. Account Executive); look values up with the " +
    "free available-fields endpoint.";

const zJobFunction = z.enum([
    "Administrative",
    "Agriculture and Environment",
    "Construction and Trades",
    "Consulting and Advisory",
    "Customer Service",
    "Design",
    "Education",
    "Energy and Utilities",
    "Entertainment and Gaming",
    "Executive and Leadership",
    "Finance",
    "Hospitality and Tourism",
    "Human Resources",
    "Legal",
    "Marketing",
    "Media and Communications",
    "Medical and Health",
    "Nonprofit and Government",
    "Not Employed",
    "Operations",
    "Other",
    "Personal and Home Services",
    "Product",
    "Project and Program Management",
    "Public Safety and Security",
    "Real Estate",
    "Research and Science",
    "Retail and Consumer",
    "Sales",
    "Software",
    "Traditional Engineering",
    "Transportation and Logistics",
]);
const zSeniority = z.enum([
    "CXO",
    "VP",
    "Director",
    "Head",
    "Manager",
    "Partner",
    "Owner / Founder",
    "Individual Contributor",
    "Intern",
    "Other",
]);
const zContractType = z.enum([
    "full-time",
    "part-time",
    "permanent",
    "contract",
    "internship",
    "self-employed",
    "freelance",
    "apprenticeship",
]);

const zLocation = z.object({
    country: oneOrMany(zText).describe('Country name, e.g. "France".')
        .optional(),
    countryCode: oneOrMany(z.string().length(2)).describe(
        "ISO 3166-1 alpha-2 country code, e.g. FR (XK for Kosovo).",
    ).optional(),
    area: oneOrMany(zText).describe(
        'Zone id, e.g. "MR:EMEA" or ["MC:DACH", "MC:NORD"]: main regions, UN ' +
            "regions, market clusters and institutional groups. Zones add up " +
            "with each other and with countryCode. The available-fields " +
            "endpoint lists them.",
    ).optional(),
    region: oneOrMany(zText).describe("State or region.").optional(),
    city: oneOrMany(zText).describe("City.").optional(),
}).strict();
const zMaxDataAgeDate = z.iso.datetime({ offset: true });

/** People Search filters (spec `SearchPeopleFilters`), all AND-combined. */
export const peopleFilterFields = {
    firstName: zText.describe("First name.").optional(),
    lastName: zText.describe("Last name.").optional(),
    headline: zText.describe("Text in the profile headline.").optional(),
    keywords: zText.describe(
        "Words searched across the whole profile. Every word must appear, " +
            "in any field; whole words only.",
    ).optional(),
    isOpenToWork: z.boolean().describe("Profiles flagged open to work.")
        .optional(),
    isCurrentlyEmployed: z.boolean().describe(
        "Whether the profile has a current employer.",
    ).optional(),
    isPremium: z.boolean().describe("LinkedIn Premium members.").optional(),
    isVerified: z.boolean().describe(
        "Profiles with a verification badge.",
    ).optional(),
    followersCount: range("followers", MAX_COUNT).optional(),
    connectionsCount: range("connections", MAX_COUNT).optional(),
    positionTitle: oneOrMany(zText).describe(
        "Current or past position title.",
    ).optional(),
    excludePositionTitle: oneOrMany(zText).describe(
        "Current or past position title to exclude.",
    ).optional(),
    companyName: oneOrMany(zText).describe("Current or past company name.")
        .optional(),
    excludeCompanyName: oneOrMany(zText).describe(
        "Current or past company name to exclude.",
    ).optional(),
    companyIndustry: oneOrMany(zText).describe(
        "Current or past company industry. " + INDUSTRY,
    ).optional(),
    excludeCompanyIndustry: oneOrMany(zText).describe(
        "Current or past company industry to exclude. " + INDUSTRY,
    ).optional(),
    companyId: oneOrMany(zText).describe(
        "Current or past company com_ id.",
    ).optional(),
    excludeCompanyId: oneOrMany(zText).describe(
        "Current or past company com_ id to exclude.",
    ).optional(),
    companyLinkedinId: oneOrMany(zText).describe(
        "Current or past company LinkedIn identifier.",
    ).optional(),
    excludeCompanyLinkedinId: oneOrMany(zText).describe(
        "Current or past company LinkedIn identifier to exclude.",
    ).optional(),
    companyPublicId: oneOrMany(zText).describe(
        "Current or past company public id or slug.",
    ).optional(),
    excludeCompanyPublicId: oneOrMany(zText).describe(
        "Current or past company public id or slug to exclude.",
    ).optional(),
    currentPositionTitle: oneOrMany(zText).describe(
        "Current position title only.",
    ).optional(),
    excludeCurrentPositionTitle: oneOrMany(zText).describe(
        "Current position title to exclude.",
    ).optional(),
    currentCompanyName: zText.describe("Current employer name.").optional(),
    excludeCurrentCompanyName: zText.describe(
        "Current employer name to exclude.",
    ).optional(),
    currentCompanyId: oneOrMany(zText).describe("Current employer com_ id.")
        .optional(),
    excludeCurrentCompanyId: oneOrMany(zText).describe(
        "Current employer com_ id to exclude.",
    ).optional(),
    currentCompanyLinkedinId: oneOrMany(zText).describe(
        "Current employer LinkedIn identifier.",
    ).optional(),
    excludeCurrentCompanyLinkedinId: oneOrMany(zText).describe(
        "Current employer LinkedIn identifier to exclude.",
    ).optional(),
    currentCompanyPublicId: oneOrMany(zText).describe(
        "Current employer public id or slug.",
    ).optional(),
    excludeCurrentCompanyPublicId: oneOrMany(zText).describe(
        "Current employer public id or slug to exclude.",
    ).optional(),
    currentCompanyIndustry: oneOrMany(zText).describe(
        "Current employer industry. " + INDUSTRY,
    ).optional(),
    currentCompanyEmployeeCountRange: range(
        "employees at the current employer",
        MAX_COUNT,
    ).optional(),
    currentFunction: oneOrMany(zJobFunction).describe("Current function.")
        .optional(),
    excludeCurrentFunction: oneOrMany(zJobFunction).describe(
        "Current function to exclude.",
    ).optional(),
    currentSubFunction: oneOrMany(zText).describe(
        "Current sub-function. " + SUB_FUNCTION,
    ).optional(),
    excludeCurrentSubFunction: oneOrMany(zText).describe(
        "Current sub-function to exclude. " + SUB_FUNCTION,
    ).optional(),
    currentSeniority: oneOrMany(zSeniority).describe("Current seniority.")
        .optional(),
    excludeCurrentSeniority: oneOrMany(zSeniority).describe(
        "Current seniority to exclude.",
    ).optional(),
    currentContractType: oneOrMany(zContractType).describe(
        "Contract type of the current position. A position that declares " +
            "none never matches.",
    ).optional(),
    excludeCurrentContractType: oneOrMany(zContractType).describe(
        "Contract type of the current position to exclude. Needs a positive " +
            "filter next to it.",
    ).optional(),
    contractType: oneOrMany(zContractType).describe(
        "Contract type of any position, current or past. A position that " +
            "declares none never matches.",
    ).optional(),
    excludeContractType: oneOrMany(zContractType).describe(
        "Contract type held in any position to exclude. Needs a positive " +
            "filter next to it.",
    ).optional(),
    schoolName: oneOrMany(zText).describe(
        "School name, matched against every education entry. Whole words; " +
            "every word must appear in the same school.",
    ).optional(),
    schoolId: oneOrMany(zText).describe(
        "Reverse Contact school id (sch_...).",
    ).optional(),
    schoolLinkedinId: oneOrMany(zText).describe(
        "School LinkedIn identifier. Some education entries do not " +
            "carry one.",
    ).optional(),
    totalExperienceMonths: range("total career length in months", 1200)
        .optional(),
    experience: z.array(
        z.object({
            dimension: z.enum(["function", "subFunction", "seniority"])
                .describe("Taxonomy dimension."),
            value: zText.describe("Value from the selected taxonomy."),
            minMonths: z.number().int().min(0).max(720).describe(
                "Minimum tenure in months.",
            ).optional(),
        }).strict(),
    ).max(10).describe(
        "Past-experience requirements, up to 10, all AND-combined.",
    ).optional(),
    skills: oneOrMany(zText).describe(
        'Skill name. Whole value, case-insensitive: "Java" does not match ' +
            '"JavaScript".',
    ).optional(),
    languages: oneOrMany(zText).describe("Language name in English.")
        .optional(),
    excludeLanguages: oneOrMany(zText).describe(
        "Language name in English to exclude. Needs a positive filter next " +
            "to it.",
    ).optional(),
    changedJobsWithinDays: z.union([
        z.literal(30),
        z.literal(60),
        z.literal(90),
        z.literal(120),
        z.literal(180),
        z.literal(365),
        z.literal(730),
    ]).describe("Current position started within the last N days.").optional(),
    location: zLocation.optional(),
    maxDataAgeDate: zMaxDataAgeDate.describe(
        "Only profiles refreshed after this ISO 8601 date-time.",
    ).optional(),
};

/** Company Search filters (spec `SearchOrganizationsFilters`). */
export const companyFilterFields = {
    companyName: zText.describe("Company name.").optional(),
    companyDomain: zText.describe("Website domain, e.g. acme.com.").optional(),
    industry: oneOrMany(zText).describe(INDUSTRY).optional(),
    specialities: oneOrMany(zText).describe(
        "Speciality listed on the company profile.",
    ).optional(),
    employeeCountRange: range("employees", MAX_COUNT).optional(),
    foundedYear: range("founding year", 2100).optional(),
    followersCount: range("followers", MAX_COUNT).optional(),
    location: zLocation.optional(),
    maxDataAgeDate: zMaxDataAgeDate.describe(
        "Only companies refreshed after this ISO 8601 date-time. Needs at " +
            "least one other filter.",
    ).optional(),
};
