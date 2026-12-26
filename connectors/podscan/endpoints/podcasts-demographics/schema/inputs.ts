import { z } from "zod";
import { zPodcastId } from "../../../schema/common.ts";

/** GET /podcasts/{podcast}/demographics */
export const zPathParams = z.strictObject({
    podcast: zPodcastId,
});
