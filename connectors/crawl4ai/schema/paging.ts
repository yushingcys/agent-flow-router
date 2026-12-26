import type { Json, RunInput } from "@shared/core";

/** A paged site tool wants its cursor alone: the cursor already holds the
 *  first call's inputs. `timeout` is about the call, not the list. */
export const cursorAlone = (
    { data }: { data: { input: RunInput } },
): RunInput => {
    const body = (data.input.body ?? {}) as Record<string, Json>;
    return body.cursor === undefined ? data.input : {
        ...data.input,
        body: {
            cursor: body.cursor,
            ...(body.timeout !== undefined ? { timeout: body.timeout } : {}),
        },
    };
};
