import { z } from "zod";
import {
    zDetailedEducation,
    zDetailedWorkExperience,
} from "../../../schema/common.ts";

/** POST /v1/linkedin-live-fetch/profile/single body (spec
 *  `profileLiveEnrich`). */
export const zLiveProfileBody = z.object({
    identifier: z.string().min(1).describe(
        "LinkedIn slug (williamhgates), profile URL, Sales Navigator " +
            "URN, or numeric user id.",
    ),
    getDetailedEducation: zDetailedEducation.optional(),
    getDetailedWorkExperience: zDetailedWorkExperience.optional(),
}).strict();
