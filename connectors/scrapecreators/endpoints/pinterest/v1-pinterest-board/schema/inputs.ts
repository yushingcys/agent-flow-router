// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/pinterest/board inputs. */
export const zQuery = z.object({
    url: z.string().describe("The URL of the board to get"),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response. Retains pins[].aggregated_pin_data.aggregated_stats.saves and pins[].pin_join.visual_annotation when Pinterest supplies them; these native save counts and keyword labels are not guaranteed for every pin. Only these nested leaves are retained...",
    ).optional(),
    cursor: z.string().describe("The cursor to get the next page of results")
        .optional(),
});
