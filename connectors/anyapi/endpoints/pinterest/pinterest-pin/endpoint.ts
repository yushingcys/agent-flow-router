// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Pinterest Pin",
        summary:
            "Fetch one public Pinterest pin by URL or numeric pin id: title, description, image, video, outbound link and site, save count, hashtags, the pinner with their follower count, and the board it was s...",
        description:
            "Fetch one public Pinterest pin by URL or numeric pin id: title, description, image, video, outbound link and site, save count, hashtags, the pinner with their follower count, and the board it was saved to, as normalized JSON. A pin that does not exist is not charged.",
        docsUrl: "https://getanyapi.com/api/pinterest/pin",
        categories: ["pinterest"],
        notes: ["Send at least one of: url, pinId."],
    },
    endpoint: "/pinterest.pin",
    request: { method: "POST", path: "/v1/run/pinterest.pin" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.00085 },
            label: "pin found",
        },
        estimate: ({ data }) => ({ counts: { RESULT: 1 } }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : 1,
            },
        }),
    },
});
