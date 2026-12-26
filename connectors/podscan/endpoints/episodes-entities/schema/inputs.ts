import { z } from "zod";
import { zEntityRole, zEpisodeId } from "../../../schema/common.ts";

/** GET /episodes/{episodeId}/entities */
export const zPathParams = z.strictObject({
    episodeId: zEpisodeId,
});

export const zQueryParams = z.strictObject({
    role: zEntityRole.describe("Only this role.").optional(),
});
