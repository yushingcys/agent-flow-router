import { z } from "zod";

/** Paging and output-shaping knobs every Search and Discover body shares.
 *  `limit` is made required at the bindings: each returned record costs a
 *  credit, so the caller states the cap. */
const zPageOptions = {
    limit: z.number().int().min(1).max(100).describe(
        "Maximum records to return, 1-100. Each record returned costs one credit.",
    ).optional(),
    offset: z.number().int().min(0).max(10_000).describe(
        "Records to skip, 0-10000. Prefer cursor for deeper pages.",
    ).optional(),
    cursor: z.string().max(65_536).describe(
        "The previous page's next_cursor. Send the same query and no offset.",
    ).optional(),
    titlecase: z.boolean().describe(
        "Format text fields (names, titles, companies, locations) in title case.",
    ).optional(),
    include_fields: z.string().describe(
        "Comma-separated fields to include in the response (default: all the product covers).",
    ).optional(),
    exclude_fields: z.string().describe(
        "Comma-separated fields to exclude, applied after include_fields.",
    ).optional(),
};

/** POST /person/search and /company/search body (OpenAPI `SearchRequest`,
 *  `CompanySearchRequest`), minus the deprecated `query`. `filters` keys
 *  are the record's own field names (143 for people, 76 for companies);
 *  Data Legion answers an unknown key with a 422 naming the closest ones. */
function zSearchBody(table: "people" | "companies", example: string) {
    return z.object({
        filters: z.record(z.string(), z.unknown()).describe(
            "Filters keyed by the record's own field names. A value or a " +
                "list (any of), {gte, lte, gt, lt} for a range, {exists: " +
                "true}, or true/false for a flag; every field given must " +
                "hold. Group with {and: [...]}, {or: [...]} or {not: {...}}, " +
                "up to 3 levels. `keywords` takes a Boolean search string. " +
                `Example: ${example}.`,
        ).optional(),
        sql: z.string().min(1).describe(
            `A SELECT * FROM ${table} WHERE ... statement. No LIMIT or ` +
                "OFFSET clause: use limit and offset.",
        ).optional(),
        es_query: z.record(z.string(), z.unknown()).describe(
            "A query object in the Elasticsearch query DSL over the " +
                "response's field paths (bool, term, terms, match, range, " +
                "exists, prefix, wildcard, nested).",
        ).optional(),
        ...zPageOptions,
    }).strict();
}

export const zPersonSearchBody = zSearchBody(
    "people",
    '{"job_title": ["vp of sales"], "company_industry": "software development"}',
);
export const zCompanySearchBody = zSearchBody(
    "companies",
    '{"industry": "software development", "size": "51-200"}',
);

/** POST /person/discover and /company/discover body (OpenAPI
 *  `DiscoverRequest`, `CompanyDiscoverRequest`). */
export const zDiscoverBody = z.object({
    query: z.string().min(3).max(1000).describe(
        "Plain-English description of who or what to find, or 'people like " +
            "<LinkedIn URL or email>' / 'companies like <domain>'.",
    ),
    ...zPageOptions,
}).strict();

export const searchNotes = [
    "Send exactly one of filters, sql or es_query; two answer 422.",
    "One credit per record returned (up to limit); an empty page is free. " +
    "`total` counts every match, so limit 1 sizes a list for one credit.",
    "Filtering on a field outside the product (contact data such as city " +
    "or state, or Premium fields) answers 400.",
];

export const discoverNotes = [
    "Beta. One credit per record returned (up to limit); an empty page and " +
    "a refused query (400) are free.",
    "Page with cursor: an offset reads the query again and pages can " +
    "overlap. 'Like one' results have no next_cursor, page those with offset.",
    "Places need a contact-data product and Premium attributes a Premium " +
    "one; a query that asks for more answers 400.",
];
