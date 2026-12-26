// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/kick/video inputs. */
export const zQuery = z.object({
    url: z.string().describe(
        "Public Kick replay URL, not a channel or clip URL.",
    ),
});
