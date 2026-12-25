// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/github/user/repositories inputs. */
export const zQuery = z.object({
    handle: z.string().describe(
        "GitHub username/handle of the user you want the repositories for",
    ).optional(),
    url: z.string().describe(
        "GitHub user URL, e.g. https://github.com/kentcdodds.",
    ).optional(),
    type: z.enum(["owner", "all", "member"]).describe(
        "Repository type. Defaults to owner. GitHub also supports all and member.",
    ).optional(),
    sort: z.enum(["created", "updated", "pushed", "full_name"]).describe(
        "Sort by created, updated, pushed, or full_name. Defaults to updated.",
    ).optional(),
    direction: z.enum(["asc", "desc"]).describe(
        "Sort direction: ascending or descending.",
    ).optional(),
    cursor: z.number().describe(
        "Cursor from the previous response. Defaults to 1.",
    ).optional(),
});
