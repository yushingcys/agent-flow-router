// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/pinterest/user/boards inputs. */
export const zQuery = z.object({
    handle: z.string().describe(
        "The username of the user to get boards for. (e.g. broadstbullycom from https://www.pinterest.com/broadstbullycom/)",
    ),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response",
    ).optional(),
});
