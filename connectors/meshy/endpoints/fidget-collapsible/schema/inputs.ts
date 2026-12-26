import { z } from "zod";
import { zImageUrl } from "../../../schema/common.ts";

export const zFidgetCollapsibleBody = z.object({
    image_url: zImageUrl("the photo whose silhouette becomes the rings"),
}).strict();
