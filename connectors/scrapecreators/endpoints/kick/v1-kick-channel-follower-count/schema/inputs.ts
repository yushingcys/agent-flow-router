// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/kick/channel/follower-count inputs. */
export const zQuery = z.object({
    url: z.string().describe("Public Kick channel URL"),
});
