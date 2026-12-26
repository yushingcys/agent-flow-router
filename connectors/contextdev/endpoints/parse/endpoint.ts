import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zParseBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Parse File to Markdown",
        summary:
            "Convert a file at a URL (PDF, Office docs, images, code, data, 60+ formats) to clean Markdown, with optional OCR for scanned PDFs.",
        description: "Fetch a file from a public http(s) URL — PDF, Word " +
            "(.docx, .doc), Excel (.xlsx, .xls, .csv), PowerPoint (.pptx, " +
            ".ppt), images, code, data files, and 60+ other formats — and " +
            "convert it into clean, LLM-ready GitHub Flavored Markdown " +
            "preserving headings, lists, tables, and slide notes. Supports " +
            "PDF page-range slicing (startPage, endPage), optional OCR for " +
            "scanned PDFs (ocr: true), custom fetch headers, cache " +
            "freshness control, and zero data retention.",
        docsUrl: "https://docs.context.dev/api-reference/utility/parse",
        categories: ["web-extraction", "data-processing"],
        notes: [
            "1 credit base per parsed file; enabling ocr adds 1 credit per scanned PDF page recovered on a fresh fetch, settled from Context.dev's key_metadata.credits_consumed.",
            "endPage must be greater than or equal to startPage when both are set.",
        ],
    },
    endpoint: "/parse",
    request: { method: "POST", path: "/web/scrape" },
    timeouts: { requestMs: 310_000, runMs: 310_000 },
    input: {
        schema: { body: zParseBody },
        toRequest: ({ data, utils }) => {
            const b = data.input.body ?? {};
            const url = utils.json.str(b, "$.url");
            const includeLinks = utils.json.optionalGet(b, "$.includeLinks");
            const includeImages = utils.json.optionalGet(b, "$.includeImages");
            const ocr = utils.json.optionalGet(b, "$.ocr");
            const startPage = utils.json.optionalNum(b, "$.startPage");
            const endPage = utils.json.optionalNum(b, "$.endPage");
            const mainContentOnly = utils.json.optionalGet(
                b,
                "$.mainContentOnly",
            );
            const country = utils.json.optionalStr(b, "$.country");
            const headers = utils.json.optionalGet(b, "$.headers");
            const maxAgeMs = utils.json.optionalNum(b, "$.maxAgeMs");
            const zdr = utils.json.optionalStr(b, "$.zdr");
            const timeoutOpts = utils.json.optionalGet(b, "$.timeoutOpts");
            const hasMarkdownParams = includeLinks !== undefined ||
                includeImages !== undefined;
            const hasPdf = ocr !== undefined || startPage !== undefined ||
                endPage !== undefined;
            const hasShared = hasPdf || mainContentOnly !== undefined ||
                country !== undefined || headers !== undefined;
            return {
                ...data.input,
                body: {
                    url,
                    formats: { markdown: true },
                    ...(hasMarkdownParams
                        ? {
                            markdownParams: {
                                ...(includeLinks !== undefined
                                    ? { includeLinks }
                                    : {}),
                                ...(includeImages !== undefined
                                    ? { includeImages }
                                    : {}),
                            },
                        }
                        : {}),
                    ...(hasShared
                        ? {
                            sharedParams: {
                                ...(country !== undefined ? { country } : {}),
                                ...(headers !== undefined ? { headers } : {}),
                                ...(mainContentOnly !== undefined
                                    ? { mainContentOnly }
                                    : {}),
                                ...(hasPdf
                                    ? {
                                        parsers: {
                                            pdf: {
                                                ...(startPage !== undefined
                                                    ? { startPage }
                                                    : {}),
                                                ...(endPage !== undefined
                                                    ? { endPage }
                                                    : {}),
                                                ...(ocr !== undefined
                                                    ? {
                                                        ocr: ocr === true
                                                            ? "auto"
                                                            : "off",
                                                    }
                                                    : {}),
                                            },
                                        },
                                    }
                                    : {}),
                            },
                        }
                        : {}),
                    ...(maxAgeMs !== undefined ? { maxAgeMs } : {}),
                    ...(zdr !== undefined ? { zdr } : {}),
                    ...(timeoutOpts !== undefined ? { timeoutOpts } : {}),
                },
            };
        },
    },
    usage: {
        /** 1 credit base per parsed file; OCR'd scanned PDF pages add 1
         *  credit per recovered page and settle via the provider's
         *  `key_metadata.credits_consumed` claim (design D27). */
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "parsed files",
            consumes: { credit: "default", amount: 1 },
        },
    },
    output: {
        /** Lift `markdown.data` to top-level `markdown` string on success
         *  and drop the unrequested `/web/scrape` format stubs. */
        fromResponse: ({ data, utils }) => {
            const success = utils.json.optionalGet(
                data.output,
                "$.markdown.success",
            );
            const md = utils.json.optionalGet(data.output, "$.markdown.data");
            let out = data.output;
            for (
                const stub of [
                    "html",
                    "screenshot",
                    "images",
                    "bytes",
                    "parsed",
                    "highlights",
                    "json",
                    "product",
                    "profile",
                ]
            ) {
                out = utils.json.pluck(out, "$." + stub).rest;
            }
            if (success === true && typeof md === "string") {
                return utils.json.merge(out, { markdown: md });
            }
            return out;
        },
    },
});
