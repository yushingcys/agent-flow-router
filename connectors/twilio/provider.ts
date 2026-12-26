import { z } from "zod";
import { defineProvider } from "@shared/core";

/**
 * Twilio Lookup v2 (twilio.com/docs/lookup/v2-api) - phone number
 * intelligence. This connector exposes Lookup only: no SMS, no calls.
 * Contract: twilio-oai `twilio_lookups_v2.json`, read 2026-12-25.
 *
 * AUTH: HTTP Basic, an API key SID as the user and its secret as the
 * password (Twilio's recommended pair for production).
 *
 * BILLING: dollars per data package requested
 * (twilio.com/en-us/user-authentication-identity/pricing/lookup). Number
 * formatting and validation are free.
 */
export default defineProvider({
    name: "twilio",
    meta: {
        displayName: "Twilio Lookup",
        summary:
            "Phone number intelligence: validity, line type, carrier, caller name and line status.",
        description: "Look up a phone number anywhere in the world: check " +
            "that it is valid and how it is formatted for free, then add " +
            "what you need to know - whether it is a mobile, landline or " +
            "VoIP line and on which carrier, the registered caller name, " +
            "and whether the line is active right now.",
        homepageUrl: "https://www.twilio.com",
        docsUrl: "https://www.twilio.com/docs/lookup/v2-api",
        categories: ["data-validation"],
    },
    auth: {
        credentials: z.object({
            apiKeySid: z.string().min(1),
            apiKeySecret: z.string().min(1),
        }).strict(),
        /** Basic base64(sid:secret), written out because `btoa` is not a
         *  global of a closed term. Both halves are ASCII. */
        inject: ({ data }) => {
            const raw = data.params.apiKeySid + ":" + data.params.apiKeySecret;
            const alphabet =
                "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            let encoded = "";
            for (let i = 0; i < raw.length; i += 3) {
                const triple = (raw.charCodeAt(i) << 16) |
                    ((i + 1 < raw.length ? raw.charCodeAt(i + 1) : 0) << 8) |
                    (i + 2 < raw.length ? raw.charCodeAt(i + 2) : 0);
                encoded += alphabet[(triple >> 18) & 63] +
                    alphabet[(triple >> 12) & 63] +
                    (i + 1 < raw.length ? alphabet[(triple >> 6) & 63] : "=") +
                    (i + 2 < raw.length ? alphabet[triple & 63] : "=");
            }
            return {
                ...data.request,
                headers: {
                    ...data.request.headers,
                    Authorization: "Basic " + encoded,
                },
            };
        },
    },
    request: { baseUrl: "https://lookups.twilio.com" },
    usage: { credits: { default: { label: "US dollars" } } },
    output: {
        /** Twilio's error body: `{code, message, more_info, status}`. */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(data.output, "$.message");
            const code = utils.json.optionalGet(data.output, "$.code");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "Twilio Lookup API error",
                ...(typeof code === "number" ? { code } : {}),
                raw: data.output,
            };
        },
    },
});
