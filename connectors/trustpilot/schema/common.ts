import { z } from "zod";

export const zBusinessUnitPath = z.object({
    businessUnitId: z.string().min(1).describe(
        "Trustpilot Business Unit ID, e.g. 507f191e810c19729de860ea.",
    ),
}).strict();
export const zCountryCode = z.string().length(2);
export const zPerPage = z.number().int().min(1).max(100);
export const zNextToken = z.string().min(1).describe(
    "nextToken of the previous page.",
);
