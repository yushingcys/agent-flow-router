import { z } from "zod";

/** GET /identity-changes/{change} */
export const zPathParams = z.strictObject({
    change: z.string().min(1).describe("Change id, like ix_xxx."),
});
