import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, FileText, Loader2, Lock, Upload, X } from "lucide-react";
import { type ChangeEvent, type FormEvent, type ReactNode, useEffect, useId, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import {
  DRAWING_BUCKET,
  DRAWING_EXTENSIONS,
  MAX_DRAWINGS,
  MAX_DRAWING_BYTES,
  SERVICE_OPTIONS,
  type EnquiryValues,
  enquirySchema,
  isAllowedDrawing,
} from "@/lib/enquiry-schema";
import { requestDrawingUpload, submitEnquiry } from "@/lib/enquiry.functions";

type Errors = Partial<Record<keyof EnquiryValues, string>>;

const empty: EnquiryValues = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  projectLocation: "",
  requiredService: "",
  projectDescription: "",
};

const accept = DRAWING_EXTENSIONS.map((e) => `.${e}`).join(",");

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string | undefined; optional?: boolean; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <Label htmlFor={id} className="text-sm font-semibold text-navy">
        {label} {optional ? <span className="font-normal text-muted-foreground">(optional)</span> : null}
      </Label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [values, setValues] = useState<EnquiryValues>({ ...empty, requiredService: defaultService ?? "" });
  const [errors, setErrors] = useState<Errors>({});
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [website, setWebsite] = useState("");
  const [sent, setSent] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const requestUpload = useServerFn(requestDrawingUpload);
  const submit = useServerFn(submitEnquiry);

  const mutation = useMutation({
    mutationFn: async (input: EnquiryValues) => {
      const drawingPaths: string[] = [];
      for (const file of files) {
        const link = await requestUpload({ data: { fileName: file.name, size: file.size } });
        if (!link.ok) throw new Error("upload");
        const { error } = await supabase.storage
          .from(DRAWING_BUCKET)
          .uploadToSignedUrl(link.path, link.token, file, { contentType: file.type || "application/octet-stream" });
        if (error) throw new Error("upload");
        drawingPaths.push(link.path);
      }
      const result = await submit({ data: { ...input, drawingPaths, website } });
      if (!result.ok) throw new Error("save");
    },
    onSuccess: () => {
      setSent(true);
      setValues(empty);
      setFiles([]);
      toast.success("Your enquiry has been received.");
    },
    onError: (e) => {
      toast.error(
        e instanceof Error && e.message === "upload"
          ? "A drawing could not be uploaded. Please try again or remove the file."
          : "Your enquiry could not be sent. Please try again or contact us on WhatsApp.",
      );
    },
  });

  const clearError = (key: keyof EnquiryValues) =>
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });

  const set = (key: keyof EnquiryValues) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    clearError(key);
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = [...files];
    let problem: string | null = null;
    for (const file of Array.from(list)) {
      if (!isAllowedDrawing(file.name)) problem = `"${file.name}" is not a supported file type.`;
      else if (file.size > MAX_DRAWING_BYTES) problem = `"${file.name}" is larger than 25 MB.`;
      else if (next.length >= MAX_DRAWINGS) problem = `You can attach up to ${MAX_DRAWINGS} files.`;
      else if (!next.some((f) => f.name === file.name && f.size === file.size)) next.push(file);
    }
    setFiles(next);
    setFileError(problem);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !(key in next)) next[key as keyof EnquiryValues] = issue.message;
      }
      setErrors(next);
      toast.error("Please check the highlighted fields.");
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  if (sent) {
    return (
      <div role="status" className="rounded-lg border border-border bg-card p-10 text-center shadow-card">
        <CheckCircle2 className="mx-auto size-14 text-blue" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-bold text-navy">Thank you. Your enquiry has been received.</h3>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Your project details and any drawings you attached have been submitted securely. We will be in touch using
          the contact details you provided.
        </p>
        <Button variant="outline" className="mt-7" onClick={() => setSent(false)}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  const describe = (key: keyof EnquiryValues) =>
    errors[key] ? { "aria-invalid": true, "aria-describedby": `${id(key)}-error` } : {};

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      data-ready={ready}
      aria-label="Design review enquiry"
      className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id("fullName")} label="Full Name" error={errors.fullName}>
          <Input id={id("fullName")} autoComplete="name" maxLength={100} value={values.fullName} onChange={set("fullName")} {...describe("fullName")} />
        </Field>
        <Field id={id("companyName")} label="Company Name" optional error={errors.companyName}>
          <Input id={id("companyName")} autoComplete="organization" maxLength={150} value={values.companyName} onChange={set("companyName")} {...describe("companyName")} />
        </Field>
        <Field id={id("email")} label="Email Address" error={errors.email}>
          <Input id={id("email")} type="email" autoComplete="email" maxLength={255} value={values.email} onChange={set("email")} {...describe("email")} />
        </Field>
        <Field id={id("phone")} label="Phone Number" error={errors.phone}>
          <Input id={id("phone")} type="tel" autoComplete="tel" maxLength={30} value={values.phone} onChange={set("phone")} {...describe("phone")} />
        </Field>
        <Field id={id("projectLocation")} label="Project Location" error={errors.projectLocation}>
          <Input id={id("projectLocation")} maxLength={150} value={values.projectLocation} onChange={set("projectLocation")} {...describe("projectLocation")} />
        </Field>
        <Field id={id("requiredService")} label="Required Service" error={errors.requiredService}>
          <Select
            value={values.requiredService}
            onValueChange={(v) => {
              setValues((prev) => ({ ...prev, requiredService: v }));
              clearError("requiredService");
            }}
          >
            <SelectTrigger id={id("requiredService")} className="w-full" {...describe("requiredService")}>
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              {SERVICE_OPTIONS.map((o) => (
                <SelectItem key={o} value={o}>
                  {o}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <div className="sm:col-span-2">
          <Field id={id("projectDescription")} label="Project Description" error={errors.projectDescription}>
            <Textarea
              id={id("projectDescription")}
              rows={5}
              maxLength={3000}
              placeholder="Building type, size, stage of design, and what you would like reviewed."
              value={values.projectDescription}
              onChange={set("projectDescription")}
              {...describe("projectDescription")}
            />
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor={id("drawings")} className="text-sm font-semibold text-navy">
            Drawing Upload <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <label
            htmlFor={id("drawings")}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              addFiles(e.dataTransfer.files);
            }}
            className="mt-2 flex cursor-pointer flex-col items-center gap-2 rounded-md border-2 border-dashed border-input bg-surface px-4 py-8 text-center transition-colors hover:border-blue focus-within:border-blue"
          >
            <Upload className="size-7 text-blue" aria-hidden="true" />
            <span className="font-medium text-navy">Choose files or drag them here</span>
            <span className="text-sm text-muted-foreground">
              PDF, DWG, DXF, DWF, RVT, IFC, ZIP, JPG or PNG. Up to {MAX_DRAWINGS} files, 25 MB each.
            </span>
            <input
              id={id("drawings")}
              type="file"
              multiple
              accept={accept}
              className="sr-only"
              onChange={(e) => {
                addFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
          {fileError ? (
            <p role="alert" className="mt-2 text-sm text-destructive">{fileError}</p>
          ) : null}
          {files.length > 0 ? (
            <ul className="mt-3 space-y-2" aria-label="Attached drawings">
              {files.map((f) => (
                <li key={`${f.name}-${f.size}`} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-md border border-border px-3 py-2 text-sm">
                  <FileText className="size-4 text-blue" aria-hidden="true" />
                  <span className="truncate">
                    {f.name} <span className="text-muted-foreground">({(f.size / 1024 / 1024).toFixed(1)} MB)</span>
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${f.name}`}
                    onClick={() => setFiles((prev) => prev.filter((x) => x !== f))}
                    className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-navy"
                  >
                    <X className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      {/* Hidden field for automated submissions; people never see or fill it. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-sm text-muted-foreground">
          <Lock className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden="true" />
          <span>
            Drawings are stored privately and used only to assess your enquiry. See our{" "}
            <Link to="/privacy-policy" className="font-medium text-blue underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </span>
        </p>
        <Button type="submit" variant="accent" size="xl" disabled={mutation.isPending} className="shrink-0">
          {mutation.isPending ? (
            <>
              <Loader2 className="animate-spin" /> Sending…
            </>
          ) : (
            "Submit Enquiry"
          )}
        </Button>
      </div>
    </form>
  );
}
