// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/search_by_coordinates inputs. */
export const zQuery = z.object({
    latitude: z.number().describe("纬度/Latitude"),
    longitude: z.number().describe("经度/Longitude"),
});
