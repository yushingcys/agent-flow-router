import { z } from "zod";

/** GET /topic-collections/{slug} */
export const zPathParams = z.strictObject({
    slug: z.string().min(1).describe(
        "Collection slug from podscan#topic-collections.",
    ),
});
