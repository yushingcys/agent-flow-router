// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_location_nearby inputs. */
export const zQuery = z.object({
    location_id: z.string().describe("地点ID（数字）/Location ID (numeric)"),
});
