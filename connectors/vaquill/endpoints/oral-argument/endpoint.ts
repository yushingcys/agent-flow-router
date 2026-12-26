import { defineEndpoint } from "@shared/core";
import { recordUsage } from "../../schema/case-law.ts";
import { zOralArgumentPath } from "./schema/inputs.ts";

/** `GET /us/oral-arguments/{argument_id}`: one argument. 1 credit. */
export default defineEndpoint({
    meta: {
        displayName: "Get US Oral Argument",
        summary: "One US court oral argument: case, date, length and " +
            "source link.",
        description:
            "Get one US court oral argument by id: its docket and court, " +
            "the caption, the date argued, the length in seconds, the " +
            "judges who heard it, whether a recording or transcript is " +
            "held, and the court's own link to it where one is known.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-courts-and-judges/get-an-oral-argument",
        categories: ["legal-research"],
        notes: [
            "`audioFileId` names a file on the vendor's side that this " +
            "connector does not serve. Use `sourceUrl` when it is set.",
        ],
    },
    request: { method: "GET", path: "/us/oral-arguments/{argument_id}" },
    input: { schema: { pathParams: zOralArgumentPath } },
    usage: recordUsage(1),
});
