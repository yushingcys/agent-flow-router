import { z } from "zod";
import { zRefUrl } from "./content.ts";

/**
 * Seedream request fragments (`POST /api/v3/images/generations`,
 * docs.byteplus.com ModelArk/1541523, read 2026-12-25), shared by the
 * generation and the layer endpoints. Optionality only (D25). Left out:
 * `response_format` (base64 would bloat the run record, the url default
 * stands), `stream`, and the account-level `safety_identifier`.
 */

export const zPrompt = z.string().min(1).describe(
    "What to generate or change, at most about 600 English words. Name the " +
        "aspect ratio or shape here when size is a tier such as 2K.",
);

export const zLayerPrompt = z.string().min(1).describe(
    "Which elements to split out. Omit it to split out every major element.",
);

export const zReferences = (max: number) =>
    z.union([zRefUrl, z.array(zRefUrl).min(1).max(max)]).describe(
        `One reference image URL, or up to ${max}, to edit or draw from ` +
            "(JPEG, PNG, WebP and more, up to 30 MB and 36 megapixels each). " +
            "Omit for text-to-image.",
    );

export const zLayerSource = zRefUrl.describe(
    "The one image to split, as a public https:// URL (PNG or JPEG, at " +
        "least 512x512 pixels in area, up to 30 MB).",
);

/** `WIDTHxHEIGHT`, or one of the model's tiers. */
export const zSize = (tiers: string[], range: string) =>
    z.string().regex(
        new RegExp(
            "^(" + tiers.map((t) => t.replace(".", "\\.")).join("|") +
                "|[1-9][0-9]{2,4}x[1-9][0-9]{2,4})$",
        ),
    ).describe(
        `A tier (${tiers.join(", ")}) whose shape follows the prompt, or ` +
            `exact pixels as WIDTHxHEIGHT, ${range}, with an aspect ratio ` +
            "from 1:16 to 16:1.",
    );

export const zLayerSize = z.enum(["1K", "1.5K", "2K", "auto"]).describe(
    "Resolution of the base image and of each layer. auto (the default) " +
        "keeps the original sizes, between 1K and 2K.",
);

export const zOutputFormat = z.enum(["png", "jpeg"]);

export const zWatermark = z.boolean().describe(
    'Add an "AI-generated" mark in the corner. Defaults to TRUE upstream; ' +
        "send false for a clean image.",
);

export const imageNotes = [
    "One synchronous call: allow up to a few minutes for large or complex " +
    "images.",
    "Images blocked by content moderation are not billed.",
];

export const layerNotes = [
    "data[] is the base image (z_index 0) followed by the layers in stacking " +
    "order, each a transparent PNG with its name, description and " +
    "bounding_box.",
    "All or nothing: if one layer fails, the request fails and is free.",
    "Every image in data[] is billed, the base included.",
];
