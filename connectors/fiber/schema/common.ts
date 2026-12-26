import { z } from "zod";

const zText = z.string().min(1);

/** `{identifier, value}`, the vendor's way to name an entity by a chosen key. */
export const zIdentifier = <const K extends readonly [string, ...string[]]>(
    kinds: K,
) => z.object({
    identifier: z.enum(kinds).describe("Which kind of identifier value is."),
    value: zText.describe("The identifier itself."),
}).strict();

/** `{value}`, the vendor's wrapper around a plain text criterion. */
export const zValue = (what: string) =>
    z.object({ value: zText.describe(what) }).strict();

/** `{value, looseMatch}`, a text criterion that can be relaxed. */
export const zLooseValue = (what: string, loose: string) =>
    z.object({
        value: zText.describe(what),
        looseMatch: z.boolean().describe(loose).optional(),
    }).strict();

export const zLocation = z.object({
    countryCode: z.string().length(3).describe(
        "ISO 3166-1 alpha-3 country code, e.g. USA or GBR.",
    ).optional(),
    stateName: zText.describe("State or region name, e.g. California.")
        .optional(),
    locality: zText.describe(
        "Free-text location, for when country, state and city are not clearly " +
            "separated.",
    ).optional(),
}).strict();

export const zDetailedEducation = z.boolean().describe(
    "Add details about each school (LinkedIn URL, website, location). " +
        "Slows the call down.",
);
export const zDetailedWorkExperience = z.boolean().describe(
    "Add details about each employer (domains, LinkedIn slug, employee " +
        "count, revenue estimate). Slows the call down.",
);
