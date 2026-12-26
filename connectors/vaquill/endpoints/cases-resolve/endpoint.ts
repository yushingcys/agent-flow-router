import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zCasesResolveBody } from "./schema/inputs.ts";

/**
 * `POST /us/cases/resolve`: turn reporter citations into cases.
 *
 * The vendor bills 1 credit PER DISTINCT CITATION, `not_found` included; a
 * string that is no citation (`unparsed`) is free. THE CALLER PAYS PER
 * CITATION THAT NAMES A CASE, the rule `#us/statutes/resolve` set: a
 * `not_found` is free to the caller and the broker absorbs it. So the count
 * is the vendor's `distinctCitations` less the distinct misses, and
 * `consolidate` adopts the vendor's claim only when there was no miss.
 *
 * `includeStatus` (the citator flag of each resolved case) is left out: it
 * adds a "status price" the vendor publishes nowhere, and it answers 422
 * while the citator is not served.
 */
export default defineEndpoint({
    meta: {
        displayName: "Resolve US Case Citations",
        summary: "Resolve reporter citations, or every one in a document, " +
            "to cases.",
        description: "Resolve US case citations to the cases they name. Send " +
            "`citations` (strings such as `410 U.S. 113`) to look up a " +
            "list, or `text` (a brief, memo or model output) to find every " +
            "case citation in it, short forms such as `Id.` and `supra` " +
            "included, each with its position and pinpoint page. Every " +
            "result says whether the citation resolved, matched several " +
            "cases (the candidates are listed), was not found, or is not a " +
            "citation. This is how you check that the citations in a " +
            "document exist.",
        docsUrl:
            "https://www.vaquill.ai/docs/api-reference/us-case-law/resolve-citations-to-cases",
        categories: ["legal-research"],
        notes: [
            "Send exactly one of `citations` and `text`: both or neither " +
            "is refused by the vendor and not billed.",
            "`resolved` means the citation exists. Compare the returned " +
            "case name with the one in your document: the resolver does " +
            "not check it, or the quote.",
            "`not_found` does not prove a citation is fabricated, only " +
            "that no case held carries it.",
        ],
    },
    request: { method: "POST", path: "/us/cases/resolve" },
    input: { schema: { body: zCasesResolveBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 1 },
            label: "citations",
            description: "one per distinct citation that names at least one " +
                "case; a citation not found is free",
        },
        /** `citations`: the distinct strings, spelled the vendor's way
         *  (`U.S.` and `U. S.` are one). `text`: the citations are only
         *  known after the run, so this is the ceiling the text allows. A
         *  full citation prints a volume and a page, so there are at most
         *  half as many as there are numbers, and the vendor refuses a text
         *  with more than 300. */
        estimate: ({ data }) => {
            const { citations, text } = data.input.body;
            const listed = (citations ?? [])
                .map((cite) => cite.replace(/[\s.]/g, "").toLowerCase())
                .filter((cite, at, all) => all.indexOf(cite) === at).length;
            const numbers = ((text ?? "").match(/\b\d+\b/g) ?? []).length;
            return {
                counts: {
                    RESULT: listed + Math.min(300, Math.floor(numbers / 2)),
                },
            };
        },
        evidence: ({ data, utils }) => {
            const found = utils.json.optionalGet(data.output, "$.results");
            const distinct = utils.json.optionalNum(
                data.output,
                "$.distinctCitations",
            ) ?? 0;
            const misses = (Array.isArray(found) ? found : [])
                .map((row) =>
                    row !== null && typeof row === "object" &&
                        !Array.isArray(row) && row.status === "not_found"
                        ? String(row.citation ?? row.input)
                            .replace(/[\s.]/g, "").toLowerCase()
                        : ""
                )
                .filter((cite, at, all) =>
                    cite !== "" && all.indexOf(cite) === at
                ).length;
            return { counts: { RESULT: Math.max(0, distinct - misses) } };
        },
        /** The provider-wide receipt strip, with one difference: the
         *  vendor's claim covers the misses too, so it is adopted only when
         *  there are none. */
        consolidate: ({ data, utils }) => {
            const { value, rest } = utils.json.pluck(
                data.output,
                "$.creditsConsumed",
            );
            const found = utils.json.optionalGet(data.output, "$.results");
            const missed = (Array.isArray(found) ? found : []).some((row) =>
                row !== null && typeof row === "object" &&
                !Array.isArray(row) && row.status === "not_found"
            );
            return {
                credits: {
                    ...(typeof value === "number" && !missed
                        ? { default: value }
                        : {}),
                },
                output: rest,
            };
        },
    },
});
