import { z } from "zod";
import { zEpisodeId } from "../../../schema/common.ts";

/** GET /episodes/{episode}/demographics */
export const zPathParams = z.strictObject({
    episode: zEpisodeId,
});
