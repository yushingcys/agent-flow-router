import { z } from "zod";

/** The printer settings Analyze and Repair Printability share. */
const zMillimeters = z.number().min(1).max(1000);

export const printFields = {
    printer_type: z.enum(["fdm", "sla", "full_color"]).describe(
        "Sets the thinnest printable wall: fdm 1.0 mm (Meshy's default), sla " +
            "0.8 mm, full_color 2.0 mm.",
    ).optional(),
    intended_print_height_mm: zMillimeters.describe(
        "Height of the print in millimeters, to judge walls at that size. " +
            "Only for a task or a .glb file. Send one size, not both.",
    ).optional(),
    intended_print_longest_side_mm: zMillimeters.describe(
        "Longest side of the print in millimeters, for any input format.",
    ).optional(),
};
