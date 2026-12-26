import { z } from "zod";

/** Path parameter of `/us/oral-arguments/{argument_id}`. */
export const zOralArgumentPath = z.object({
    argument_id: z.string().regex(/^USARG_[0-9A-F]{20}$/).describe(
        "The oral argument id: `USARG_` and 20 uppercase hex characters, " +
            "as returned by the oral argument list or on a docket.",
    ),
}).strict();
