// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Events",
        summary:
            "Search Google Events, the concerts, festivals, conferences, meetups and shows Google gathers from Ticketmaster, Eventbrite, Bandsintown, Songkick, venue sites and other listings, and get every even...",
        description:
            'Search Google Events, the concerts, festivals, conferences, meetups and shows Google gathers from Ticketmaster, Eventbrite, Bandsintown, Songkick, venue sites and other listings, and get every event Google shows for the query in one call, usually 20 to 30: title, date and start time, venue with its Google Maps link, address, the event or ticket page and the site it is on, image, price or free when Google shows it, and category. Write the place into the query ("concerts in austin") or send location.',
        docsUrl: "https://getanyapi.com/api/google/events",
        categories: ["events"],
    },
    endpoint: "/google.events",
    request: { method: "POST", path: "/v1/run/google.events" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.012 },
            label: "request",
        },
    },
});
