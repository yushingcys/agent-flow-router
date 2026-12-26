import { z } from "zod";
import {
    zDetailedEducation,
    zDetailedWorkExperience,
} from "../../../schema/common.ts";

/** POST /v1/nlp-search/run body (spec `slushieRun`). The exclusion-list ids
 *  are not carried: those lists live in our account. */
export const zSearchBody = z.object({
    query: z.string().min(1).max(5000).describe(
        "Plain-language description of the people or companies to find.",
    ).optional(),
    pageToken: z.string().min(1).describe(
        "output.nextPageToken of the previous page.",
    ).optional(),
    pageSize: z.number().int().min(1).max(1000).describe(
        "Results per page, 1-1000 (vendor default 25). Each one is " +
            "billed.",
    ).optional(),
    getDetailedEducation: zDetailedEducation.describe(
        "Add details about each school. People results only; slower.",
    ).optional(),
    getDetailedWorkExperience: zDetailedWorkExperience.describe(
        "Add details about each employer. People results only; slower.",
    ).optional(),
}).strict();
