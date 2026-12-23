import { notifyOwner } from "@lovable.dev/email-js";

import { supabaseAdmin } from "@/integrations/supabase/client.server";

import { DRAWING_BUCKET, drawingExtension, type SubmitEnquiry } from "./enquiry-schema";

export async function createDrawingUpload(fileName: string) {
  const base =
    fileName
      .replace(/\.[^.]+$/, "")
      .replace(/[^A-Za-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "drawing";
  const path = `enquiries/${crypto.randomUUID()}/${base}.${drawingExtension(fileName)}`;
  const { data, error } = await supabaseAdmin.storage.from(DRAWING_BUCKET).createSignedUploadUrl(path);
  if (error || !data) {
    console.error("drawing upload link failed", error?.message);
    return { ok: false as const };
  }
  return { ok: true as const, path: data.path, token: data.token };
}

export async function saveEnquiry(input: SubmitEnquiry) {
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from("enquiries").insert({
    id,
    full_name: input.fullName,
    company_name: input.companyName,
    email: input.email,
    phone: input.phone,
    project_location: input.projectLocation,
    required_service: input.requiredService,
    project_description: input.projectDescription,
    drawing_paths: input.drawingPaths,
  });
  if (error) {
    console.error("enquiry insert failed", error.message);
    return { ok: false as const };
  }
  if (input.website) return { ok: true as const }; // a bot: stored, not emailed

  const drawings = input.drawingPaths.length
    ? `${input.drawingPaths.length} file(s) in the private "${DRAWING_BUCKET}" storage:\n${input.drawingPaths.map((p) => `  - ${p}`).join("\n")}`
    : "None uploaded";
  const result = await notifyOwner(
    {
      subject: "New design review enquiry",
      text: [
        `Name: ${input.fullName}`,
        `Company: ${input.companyName || "-"}`,
        `Email: ${input.email}`,
        `Phone: ${input.phone}`,
        `Project location: ${input.projectLocation}`,
        `Required service: ${input.requiredService}`,
        "",
        "Project description:",
        input.projectDescription,
        "",
        `Drawings: ${drawings}`,
      ].join("\n"),
      replyTo: input.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true as const };
}
