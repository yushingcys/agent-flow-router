// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Profile (basic)",
        summary:
            "Lightweight profile: name, avatar, location, about text, followers, public id, current company, and a basic experience/education list (company + dates; headline, job titles, the current-role flag a...",
        description:
            "Lightweight profile: name, avatar, location, about text, followers, public id, current company, and a basic experience/education list (company + dates; headline, job titles, the current-role flag and the connections label only where the source and the profile show them, so name headline or currentPosition in requireFields when you need them; no per-role descriptions or skills; past companies may be redacted). How much work history comes back varies by source and may be only the latest role. This reads LinkedIn signed out: for most members the about text is only its first 80 to 90 characters, and a profile LinkedIn shows only to signed-in members comes back found: false with reason unavailable. For those profiles, the full about text, the full work history, skills, certifications, and verified flags use linkedin.profile.",
        docsUrl: "https://getanyapi.com/api/linkedin/profile-thin",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.profile_thin",
    request: { method: "POST", path: "/v1/run/linkedin.profile_thin" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00034 },
            label: "request",
        },
    },
});
