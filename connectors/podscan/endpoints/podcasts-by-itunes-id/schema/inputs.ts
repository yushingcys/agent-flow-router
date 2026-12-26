import { z } from "zod";

/** GET /podcasts/search/by/itunesid */
export const zQueryParams = z.strictObject({
    itunes_id: z.string().min(1).describe(
        'The number after "id" in an Apple Podcasts link, like 1200361736.',
    ),
});
