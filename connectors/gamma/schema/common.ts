import { z } from "zod";
import { type RunInput, Unit, UsageModelKind } from "@shared/core";

/** Fragments shared by the Gamma generators, read from the OpenAPI blocks on
 *  developers.gamma.app on 2026-12-25. */

export const zFormat = z.enum([
    "presentation",
    "document",
    "social",
    "webpage",
]).describe("What to make. Gamma defaults to presentation.");

export const zExportAs = z.enum(["pptx", "pdf", "png"]).describe(
    "Also export the finished gamma to a file, returned as exportUrl. png is " +
        "a zip with one image per card.",
);

export const zThemeId = z.string().min(1).max(128).describe(
    "Theme to apply, by an id from the themes endpoint.",
);

export const zTitle = z.string().min(1).max(500).describe(
    "Title of the gamma. Omit to derive it from the content.",
);

export const zInstructions = z.string().max(5000).describe(
    "Extra guidance on tone, audience, language or style.",
);

/** Only the link access: workspaceAccess is about our own workspace, and
 *  emailOptions sends mail. */
const zExternalAccess = z.enum(["view", "comment", "edit", "noAccess"])
    .describe(
        "What anyone with the link can do. noAccess leaves only the export " +
            "file.",
    );

export const zSharingOptions = z.object({
    externalAccess: zExternalAccess.optional(),
}).strict();

/** The binding: without link access the caller could not open the gamma, so
 *  view is on unless they turn it off. */
export const zSharingBinding = zSharingOptions.extend({
    externalAccess: zExternalAccess.default("view"),
}).prefault({});

export const agentFields = {
    themeId: zThemeId.optional(),
    sourceUrls: z.array(
        z.string().regex(/^https?:\/\/\S+$/, "must be an http(s) URL"),
    ).max(10).describe(
        "Up to 10 public pages the agent reads as source material.",
    ).optional(),
    title: zTitle.optional(),
    quality: z.enum(["lite", "standard", "max"]).describe(
        "Higher presets use stronger models and more credits. max needs a " +
            "Gamma Pro plan or above.",
    ).optional(),
    exportAs: zExportAs.optional(),
    sharingOptions: zSharingOptions.optional(),
};

/** Keep the agent out of the apps connected to the shared workspace. */
export const withoutConnectors = (
    { data }: { data: { input: RunInput } },
): RunInput => ({
    ...data.input,
    body: Object.assign({}, data.input.body, { disableConnectors: true }),
});

/** One line: the credits Gamma deducted. */
export const creditModel = {
    kind: UsageModelKind.PER_UNIT,
    unit: Unit.CREDIT,
    label: "Gamma credits",
    description: "credits Gamma deducted for the finished job",
    consumes: { credit: "default", amount: 1 },
} as const;

/** Agent jobs cost what the agent does, and Gamma publishes no rate or
 *  ceiling, so there is nothing to deduce before the run. */
export const estimateAgent = () => ({ counts: {} });
