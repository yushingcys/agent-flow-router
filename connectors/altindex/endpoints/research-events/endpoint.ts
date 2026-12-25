import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /research/events */
export default defineEndpoint({
    meta: {
        displayName: "List Detected Stock Events",
        summary:
            "List detected events: layoffs, acquisitions, score moves and " +
            "social spikes.",
        description:
            "Threshold crossings and narrative events for one stock or the " +
            "whole market, newest first.",
        categories: ["equities", "company-news"],
        notes: ["The fields of a row depend on its `type`."],
    },
    request: { method: "GET", path: "/research/events" },
    input: { schema: { queryParams: zQueryParams } },
});
