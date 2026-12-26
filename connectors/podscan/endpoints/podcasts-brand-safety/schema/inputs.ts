import { z } from "zod";
import { zPodcastId } from "../../../schema/common.ts";

/** GET /podcasts/{podcast}/brand-safety */
export const zPathParams = z.strictObject({
    podcast: zPodcastId,
});
