import type { LucideIcon } from "lucide-react";
import {
  Building,
  ClipboardList,
  Cog,
  DraftingCompass,
  Droplets,
  Factory,
  FileSearch,
  FileText,
  HardHat,
  Handshake,
  Home,
  Layers,
  MessagesSquare,
  Ruler,
  Scale,
  ScanSearch,
  Upload,
  Wrench,
} from "lucide-react";

type IconItem = { icon: LucideIcon; title: string; text: string };

export const reviewReasons = [
  "Identify potential design discrepancies.",
  "Review technical drawings and specifications.",
  "Check coordination between different engineering systems.",
  "Highlight constructability concerns.",
  "Help reduce avoidable rework.",
  "Support quality and compliance objectives.",
];

export const processSteps: (IconItem & { detail: string; youProvide: string; youReceive: string })[] = [
  {
    icon: Upload,
    title: "Submit Drawings",
    text: "Client shares engineering drawings and project requirements.",
    detail:
      "Send us the drawings you would like reviewed together with a short description of the project and what concerns you most. We confirm the scope of the review with you before starting.",
    youProvide: "Drawings in PDF or CAD format, specifications where available, and your review priorities.",
    youReceive: "A confirmed review scope.",
  },
  {
    icon: FileSearch,
    title: "Technical Assessment",
    text: "Review drawings, layouts and specifications.",
    detail:
      "We work through the drawing set discipline by discipline, then across disciplines, reading layouts against sections, schedules and specifications.",
    youProvide: "Answers to any clarification questions about the design intent.",
    youReceive: "Queries where information is missing or unclear.",
  },
  {
    icon: ScanSearch,
    title: "Identify Observations",
    text: "Highlight discrepancies, potential conflicts and technical concerns.",
    detail:
      "Each concern is recorded against a drawing reference and location, with a note on why it matters and how significant it is likely to be.",
    youProvide: "Nothing further at this stage.",
    youReceive: "Early notice of any major concerns.",
  },
  {
    icon: FileText,
    title: "Review Report",
    text: "Prepare structured observations and recommendations.",
    detail:
      "Observations are compiled into a structured report, grouped by system and drawing, with practical recommendations your design team can act on.",
    youProvide: "Time for your team to read the report.",
    youReceive: "A structured review report with observations and recommendations.",
  },
  {
    icon: MessagesSquare,
    title: "Final Consultation",
    text: "Discuss findings and support the client during revisions.",
    detail:
      "We walk through the findings with you and your design team, answer questions, and remain available while revisions are made.",
    youProvide: "Your team's responses and revised drawings, if you would like them looked at again.",
    youReceive: "A discussion of the findings and support during revisions.",
  },
];

export const whyChoose: IconItem[] = [
  { icon: Scale, title: "Independent Third-Party Perspective", text: "We do not design, supply or install, so our observations are made on technical merit alone." },
  { icon: Layers, title: "Multi-Disciplinary Technical Review", text: "Building, plumbing, pipeline, drainage, fire protection and MEP drawings reviewed together." },
  { icon: ScanSearch, title: "Detailed Drawing Assessment", text: "Drawings are read sheet by sheet and cross-checked, not sampled." },
  { icon: Wrench, title: "Practical Engineering Recommendations", text: "Observations come with workable suggestions rather than a list of problems." },
  { icon: Handshake, title: "Client-Focused Approach", text: "The review scope is shaped around your project, your programme and your concerns." },
  { icon: Ruler, title: "Quality and Constructability Focus", text: "We look at whether the design can be built, accessed and maintained as drawn." },
];

export const clients: { icon: LucideIcon; title: string }[] = [
  { icon: Building, title: "Real Estate Developers" },
  { icon: HardHat, title: "Builders and Construction Companies" },
  { icon: DraftingCompass, title: "Architects and Architectural Firms" },
  { icon: Cog, title: "MEP Contractors" },
  { icon: Droplets, title: "Plumbing Contractors" },
  { icon: ClipboardList, title: "Project Management Consultants" },
  { icon: Factory, title: "Industrial Facilities" },
  { icon: Home, title: "Individual Property Owners" },
];
