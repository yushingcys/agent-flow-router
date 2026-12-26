// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/github/repository inputs. */
export const zQuery = z.object({
    url: z.string().describe("GitHub repository URL"),
});
