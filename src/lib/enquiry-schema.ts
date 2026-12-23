import { z } from "zod";

export const DRAWING_BUCKET = "project-drawings";
export const MAX_DRAWINGS = 5;
export const MAX_DRAWING_BYTES = 25 * 1024 * 1024;
export const DRAWING_EXTENSIONS = ["pdf", "dwg", "dxf", "dwf", "rvt", "ifc", "zip", "jpg", "jpeg", "png"] as const;

export const SERVICE_OPTIONS = [
  "Building Design Review",
  "Plumbing Design Review",
  "Pipeline Design Review",
  "Drainage & Sewerage Design Review",
  "Fire Safety Design Review",
  "MEP Coordination & Technical Review",
  "Site Inspection Services",
  "Not sure yet – please advise",
] as const;

export function drawingExtension(fileName: string): string {
  return /\.([A-Za-z0-9]+)$/.exec(fileName)?.[1]?.toLowerCase() ?? "";
}

export function isAllowedDrawing(fileName: string): boolean {
  return (DRAWING_EXTENSIONS as readonly string[]).includes(drawingExtension(fileName));
}

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long"),
  companyName: z.string().trim().max(150, "Company name is too long"),
  email: z.string().trim().email("Please enter a valid email address").max(255, "Email is too long"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a phone number")
    .max(30, "Phone number is too long")
    .regex(/^[+0-9()\-\s]+$/, "Use digits, spaces and + only"),
  projectLocation: z.string().trim().min(2, "Please enter the project location").max(150, "Location is too long"),
  requiredService: z
    .string()
    .refine((v) => (SERVICE_OPTIONS as readonly string[]).includes(v), "Please choose a service"),
  projectDescription: z
    .string()
    .trim()
    .min(10, "Please describe the project in a few words")
    .max(3000, "Please keep the description under 3,000 characters"),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;

export const submitEnquirySchema = enquirySchema.extend({
  drawingPaths: z
    .array(z.string().regex(/^enquiries\/[0-9a-f-]{36}\/[A-Za-z0-9._-]{1,120}$/))
    .max(MAX_DRAWINGS),
  // Hidden field a person leaves empty.
  website: z.string().max(200),
});

export type SubmitEnquiry = z.infer<typeof submitEnquirySchema>;

export const uploadRequestSchema = z.object({
  fileName: z.string().min(1).max(200).refine(isAllowedDrawing, "Unsupported file type"),
  size: z.number().int().positive().max(MAX_DRAWING_BYTES, "File is larger than 25 MB"),
});
