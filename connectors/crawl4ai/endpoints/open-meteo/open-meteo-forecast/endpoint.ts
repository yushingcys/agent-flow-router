// Mirrors https://api.crawl4ai.com/tools/open-meteo-forecast, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    days: z.number().int().describe(
        "`days` is 1 to 16. Default 7.",
    ).optional(),
    latitude: z.string().describe(
        "Give `place` (a city name, looked up first: one extra unit) or " +
            "both `latitude` and `longitude`",
    ).optional(),
    longitude: z.string().describe(
        "Give `place` (a city name, looked up first: one extra unit) or " +
            "both `latitude` and `longitude`",
    ).optional(),
    place: z.string().describe(
        "Give `place` (a city name, looked up first: one extra unit) or " +
            "both `latitude` and `longitude`",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Weather Forecast",
        summary:
            "Daily weather forecast for a city or a pair of coordinates, up " +
            "to 16 days.",
        description:
            "One row per day of the daily forecast from Open-Meteo (no " +
            "key): date, the weather in words and its WMO code, max and min " +
            "temperature in °C, precipitation in mm, the highest chance of " +
            "rain in %, the strongest wind in km/h, sunrise and sunset in " +
            "the place's local time. Give `place` (a city name, looked up " +
            "first: one extra unit) or both `latitude` and `longitude`; " +
            "`place` wins when both are set. `days` is 1 to 16.",
        docsUrl: "https://crawl4ai.com/tools/open-meteo-forecast",
        categories: ["weather"],
        notes: [
            "Rows carry: date, weather, code, temp_max, temp_min, " +
            "precipitation_mm, precipitation_chance, wind_max, sunrise, " +
            "sunset, place, timezone.",
            "Cost in credits ($0.001 each): 1 credit; 1.5 with a place name.",
        ],
    },
    endpoint: "/open-meteo/forecast",
    request: { method: "POST", path: "/tools/open-meteo-forecast" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(1000 * (data.input.body.place ? 1.5 : 1)),
            },
        }),
    },
});
