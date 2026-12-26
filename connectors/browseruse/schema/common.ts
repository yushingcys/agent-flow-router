import { z } from "zod";

/** Input mirrors shared across endpoints (REST v4 OpenAPI, read
 *  2026-12-25). Optionality only, no defaults. */

export const zBrowserId = z.string().min(1).describe(
    "The id of a browser YOU OWN (from /browser-sessions/provision or " +
        "/browser-sessions/list).",
);
export const zSessionId = z.string().min(1).describe(
    "The id of an agent session YOU OWN (`sessionId` from /agent/run or " +
        "/agent-sessions/list).",
);
export const zProfileId = z.string().min(1).describe(
    "The id of a browser profile YOU OWN (from /browser-profiles/provision " +
        "or /browser-profiles/list): the browser starts with its cookies " +
        "and logins, and saves them back.",
);

export const zProxyCountry = z.string().regex(/^[a-z]{2}$/).nullable()
    .describe(
        "Two-letter lowercase country of the residential proxy, e.g. us, " +
            "de. null runs without a proxy. Default us. Proxy traffic is $5 " +
            "per GB, traffic without a proxy $0.20.",
    );

export const zBrowserPath = z.object({ browserId: zBrowserId }).strict();
export const zSessionPath = z.object({ sessionId: zSessionId }).strict();
