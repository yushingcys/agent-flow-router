// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_location_info inputs. */
export const zQuery = z.object({
    location_id: z.string().describe("地点ID/Location ID"),
    show_nearby: z.boolean().describe(
        "是否显示附近地点/Whether to show nearby places",
    ).optional(),
});
