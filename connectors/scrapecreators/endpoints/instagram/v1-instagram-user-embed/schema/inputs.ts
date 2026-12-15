// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/user/embed inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Instagram handle"),
});
