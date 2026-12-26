import { z } from "zod";

/** GET /iab-categories/{id} */
export const zPathParams = z.strictObject({
    id: z.string().min(1).describe("Category id from podscan#iab-categories."),
});
