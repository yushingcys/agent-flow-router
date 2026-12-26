import { z } from "zod";

/** GET /podcasts/search/by/guid */
export const zQueryParams = z.strictObject({
    guid: z.string().min(1).describe("The podcast:guid value."),
});
