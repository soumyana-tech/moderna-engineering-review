import { createServerFn } from "@tanstack/react-start";

import { submitEnquirySchema, uploadRequestSchema } from "./enquiry-schema";
import { createDrawingUpload, saveEnquiry } from "./enquiry.server";

/** Issues a one-off upload link into the private drawings storage. */
export const requestDrawingUpload = createServerFn({ method: "POST" })
  .inputValidator((d) => uploadRequestSchema.parse(d))
  .handler(async ({ data }) => createDrawingUpload(data.fileName));

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => submitEnquirySchema.parse(d))
  .handler(async ({ data }) => saveEnquiry(data));
