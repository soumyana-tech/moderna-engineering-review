import { describe, expect, it } from "vitest";

import { MAX_DRAWING_BYTES, enquirySchema, isAllowedDrawing, uploadRequestSchema } from "@/lib/enquiry-schema";

describe("drawing uploads", () => {
  it("accepts PDF and CAD files", () => {
    for (const name of ["Plan A.pdf", "L01-plumbing.DWG", "drainage.dxf"]) {
      expect(isAllowedDrawing(name)).toBe(true);
    }
  });

  it("rejects other file types", () => {
    for (const name of ["setup.exe", "script.js", "noextension"]) {
      expect(isAllowedDrawing(name)).toBe(false);
    }
  });

  it("rejects files over the upload limit", () => {
    expect(uploadRequestSchema.safeParse({ fileName: "a.pdf", size: MAX_DRAWING_BYTES }).success).toBe(true);
    expect(uploadRequestSchema.safeParse({ fileName: "a.pdf", size: MAX_DRAWING_BYTES + 1 }).success).toBe(false);
  });
});

describe("enquiry form", () => {
  const valid = {
    fullName: "Test Person",
    companyName: "",
    email: "test@example.com",
    phone: "+91 90000 00000",
    projectLocation: "Bhubaneswar",
    requiredService: "Plumbing Design Review",
    projectDescription: "Review of plumbing drawings for a residential block.",
  };

  it("accepts a complete enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("requires a valid email and a listed service", () => {
    expect(enquirySchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, requiredService: "Something else" }).success).toBe(false);
  });
});
