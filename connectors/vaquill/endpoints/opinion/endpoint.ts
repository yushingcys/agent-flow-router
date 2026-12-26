import { defineEndpoint } from "@shared/core";
import { recordUsage, zOpinionPath } from "../../schema/case-law.ts";
import { zOpinionQuery } from "./schema/inputs.ts";

/** `GET /us/opinions/{opinion_id}`: the text of one opinion. 2 credits
 *  whatever the length; an opinion with no text to serve is free. */
export default defineEndpoint({
    meta: {
        displayName: "Get US Opinion Text",
        summary: "Full text of one US court opinion, as HTML or plain " +
            "text.",
        description:
            "Get the full text of one US court opinion with its author, " +
            "kind (majority, concurrence, dissent and so on), court and " +
            "decision date. Ask for `text` to feed a model or a search " +
            "index, or `html` for markup in which each citation to a case " +
            "held carries that case's id. A decision can have several " +
            "opinions, listed on the case.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-case-law/get-the-text-of-an-opinion",
        categories: ["legal-research"],
        notes: [
            "`textFromOcr: true` marks text read from a scan: check a " +
            "quote before relying on it.",
            "`bodyUnavailable: true` means no text is served for the " +
            "opinion, and the call is free.",
        ],
    },
    request: { method: "GET", path: "/us/opinions/{opinion_id}" },
    input: { schema: { pathParams: zOpinionPath, queryParams: zOpinionQuery } },
    usage: recordUsage(2),
});
