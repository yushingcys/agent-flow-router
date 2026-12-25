import { defineEndpoint } from "@shared/core";
import { creditModel, zSharingBinding } from "../../schema/common.ts";
import { zGenerationBody } from "./schema/inputs.ts";

const zImageOptions = zGenerationBody.shape.imageOptions.unwrap();

/** Gamma calls this generator Classic and keeps it supported. It is the one
 *  that can keep the caller's own text, and the one with published prices. */
export default defineEndpoint({
    meta: {
        displayName: "Gamma Classic Generation",
        summary:
            "Turn markdown or notes into a designed deck or document, keeping your own text if you want.",
        description: "Lay out text you already have as a presentation, " +
            "document or social post: keep it word for word, condense it, or " +
            "expand a short brief. Set the number of cards, language, tone, " +
            "card size and image source directly. Returns gammaUrl, and " +
            "exportUrl for a PPTX, PDF or PNG when you set exportAs. 1 to 3 " +
            "credits per card, plus 2 to 125 per AI image.",
        docsUrl:
            "https://developers.gamma.app/generations-classic/create-generation",
        categories: ["presentations"],
        notes: [
            "The hold prices 3 credits per card and one AI image per card; " +
            "the bill is the credits Gamma reports.",
            "Set imageOptions.source to noImages, or to a stock or web " +
            "source, to pay for text only.",
        ],
    },
    request: { method: "POST", path: "/v1.0/generations" },
    input: {
        schema: {
            body: zGenerationBody.extend({
                numCards: zGenerationBody.shape.numCards.unwrap().default(10),
                cardSplit: zGenerationBody.shape.cardSplit.unwrap()
                    .default("auto"),
                imageOptions: zImageOptions.extend({
                    source: zImageOptions.shape.source.unwrap()
                        .default("aiGenerated"),
                }).prefault({}),
                sharingOptions: zSharingBinding,
            }),
        },
        // Gamma picks an image model at any price when none is named. Name
        // the cheapest, so the hold covers the run.
        toRequest: ({ data, utils }) => {
            const body = data.input.body;
            const source = utils.json.optionalGet(
                body ?? {},
                "$.imageOptions.source",
            );
            const model = utils.json.optionalGet(
                body ?? {},
                "$.imageOptions.model",
            );
            if (source !== "aiGenerated" || model !== undefined) {
                return data.input;
            }
            return {
                ...data.input,
                body: utils.json.merge(body ?? {}, {
                    imageOptions: utils.json.merge(
                        utils.json.get(body ?? {}, "$.imageOptions"),
                        { model: "flux-2-klein" },
                    ),
                }),
            };
        },
    },
    usage: {
        model: creditModel,
        estimate: ({ data }) => {
            const PER_IMAGE: Record<string, number> = {
                "flux-1-quick": 2,
                "flux-2-klein": 2,
                "flux-kontext-fast": 2,
                "gpt-image-2-mini": 5,
                "flux-1-pro": 8,
                "flux-2-pro": 8,
                "ideogram-v3-turbo": 6,
                "recraft-v4": 12,
                "leonardo-phoenix": 15,
                "flux-2-flex": 20,
                "flux-2-max": 20,
                "flux-kontext-pro": 20,
                "ideogram-v3": 20,
                "recraft-v3": 20,
                "gemini-2.5-flash-image": 20,
                "gpt-image-2": 20,
                "flux-1-ultra": 30,
                "dall-e-3": 33,
                "gemini-3.1-flash-image-mini": 34,
                "flux-kontext-max": 40,
                "recraft-v3-svg": 40,
                "recraft-v4-svg": 40,
                "ideogram-v3-quality": 45,
                "gemini-3.1-flash-image": 50,
                "gemini-3-pro-image": 70,
                "gemini-3.1-flash-image-hd": 75,
                "gpt-image-2-hd": 115,
                "gemini-3-pro-image-hd": 120,
                "recraft-v4-pro": 125,
            };
            const body = data.input.body;
            const cards = body.cardSplit === "inputTextBreaks"
                ? body.inputText.split("\n---\n").length
                : body.numCards;
            const image = body.imageOptions.source === "aiGenerated"
                ? PER_IMAGE[body.imageOptions.model ?? "flux-2-klein"]
                : 0;
            return { counts: { CREDIT: cards * (3 + image) } };
        },
    },
});
