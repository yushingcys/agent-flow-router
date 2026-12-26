import { z } from "zod";
import { zPodcastId } from "../../../schema/common.ts";

/** GET /podcasts/{podcast}/latest/sponsor */
export const zPathParams = z.strictObject({
    podcast: zPodcastId,
});
