import type { UsageConsolidateFn } from "@shared/core";

/** The vendor's own meter, shared by every endpoint that reports one:
 *  `usage.cost` leaves the payload, its `total_cost` (USD) is the claim.
 *  Omitted when absent, so the rate card settles. */
export const settleOnCost: UsageConsolidateFn = ({ data, utils }) => {
    const { value, rest } = utils.json.pluck(data.output, "$.usage.cost");
    const total = value === undefined
        ? undefined
        : utils.json.optionalGet(value, "$.total_cost");
    return {
        credits: {
            ...(typeof total === "number" ? { default: total } : {}),
        },
        output: rest,
    };
};
