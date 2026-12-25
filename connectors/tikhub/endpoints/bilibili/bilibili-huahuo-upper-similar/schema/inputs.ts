// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/upper_similar inputs. */
export const zQuery = z.object({
    upper_mid: z.number().int().describe("UP主UID"),
});
