import type { LucideIcon } from "lucide-react";
import { Building2, ClipboardCheck, Droplets, Flame, Layers, Waves, Waypoints } from "lucide-react";

import buildingImg from "@/assets/service-building.webp";
import drainageImg from "@/assets/service-drainage.webp";
import fireImg from "@/assets/service-fire.webp";
import mepImg from "@/assets/service-mep.webp";
import pipelineImg from "@/assets/service-pipeline.webp";
import plumbingImg from "@/assets/service-plumbing.webp";
import inspectionImg from "@/assets/site-inspection.webp";

export type ServiceSlug =
  | "building-design-review"
  | "plumbing-design-review"
  | "pipeline-design-review"
  | "drainage-sewerage-review"
  | "fire-safety-design-review"
  | "mep-coordination-review"
  | "site-inspection";

export type Service = {
  slug: ServiceSlug;
  path: `/${ServiceSlug}`;
  title: string;
  navLabel: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  summary: string;
  intro: string[];
  scope: string[];
  focus: { title: string; text: string }[];
  benefits: { title: string; text: string }[];
  note?: string;
  seoTitle: string;
  seoDescription: string;
};

export const services: Record<ServiceSlug, Service> = {
  "building-design-review": {
    slug: "building-design-review",
    path: "/building-design-review",
    title: "Building Design Review",
    navLabel: "Building Design Review",
    icon: Building2,
    image: buildingImg,
    imageAlt: "Architectural floor plans with review markups, a scale ruler and pencil",
    summary:
      "An independent look at architectural drawings and building layouts to find discrepancies and constructability concerns before work starts on site.",
    intro: [
      "Building plans pass through many hands. Each revision is a chance for a dimension, a level or a reference to drift out of step with the rest of the set.",
      "Our building plan review services read the drawings as a whole: plans against sections, layouts against structural and services drawings, and the design intent against what can practically be built.",
    ],
    scope: [
      "Architectural drawing review",
      "Building layout assessment",
      "Review of engineering drawing coordination",
      "Identification of design discrepancies",
      "Constructability observations",
    ],
    focus: [
      { title: "Drawing consistency", text: "Plans, sections, elevations and schedules checked against one another for mismatched dimensions, levels and references." },
      { title: "Space for services", text: "Shafts, plant rooms, ceiling voids and risers assessed for whether the engineering systems shown can realistically fit." },
      { title: "Buildability", text: "Details and sequences that are likely to cause difficulty, delay or rework on site are raised early." },
    ],
    benefits: [
      { title: "Fewer surprises on site", text: "Discrepancies are far cheaper to resolve on paper than in concrete." },
      { title: "Clearer information for contractors", text: "A coordinated drawing set reduces queries and assumptions during construction." },
      { title: "An unbiased second opinion", text: "We have no stake in the design, so observations are made purely on technical merit." },
      { title: "Structured, usable feedback", text: "Every observation is referenced to a drawing and location so the design team can act on it." },
    ],
    seoTitle: "Building Plan Review Services | Moderna MEP Design Review",
    seoDescription:
      "Independent building design review: architectural drawing review, layout assessment, coordination checks and constructability observations before you build.",
  },
  "plumbing-design-review": {
    slug: "plumbing-design-review",
    path: "/plumbing-design-review",
    title: "Plumbing Design Review",
    navLabel: "Plumbing Design Review",
    icon: Droplets,
    image: plumbingImg,
    imageAlt: "Hot and cold water supply pipework with valves and gauges beside a plumbing isometric drawing",
    summary:
      "Technical review of water supply and plumbing layouts, covering distribution, sizing, routing and fixture connections.",
    intro: [
      "Plumbing systems are largely hidden once a building is finished, which makes design-stage errors expensive to correct later.",
      "As a plumbing design review consultant, we assess water supply drawings for sound engineering logic: how water reaches every fixture, at what size, by which route, and whether the layout can be installed and maintained.",
    ],
    scope: [
      "Water supply system review",
      "Hot and cold water distribution",
      "Plumbing layout verification",
      "Pipe sizing and routing assessment",
      "Fixture and sanitary connection review",
    ],
    focus: [
      { title: "Distribution logic", text: "Risers, branches and zoning reviewed from source to the furthest fixture, including hot water circulation." },
      { title: "Sizing and routing", text: "Pipe sizes and routes assessed against the layout for consistency, practicality and avoidable complexity." },
      { title: "Connections and access", text: "Fixture connections, isolation points and access for maintenance checked against the architectural layout." },
    ],
    benefits: [
      { title: "Reduced avoidable rework", text: "Routing and sizing concerns are raised before pipework is cut and fixed." },
      { title: "Better coordination", text: "Plumbing is checked against structure and other services, not in isolation." },
      { title: "Maintainable systems", text: "Valve locations and access are reviewed with long-term operation in mind." },
      { title: "Practical recommendations", text: "Observations come with workable suggestions the design team can adopt." },
    ],
    seoTitle: "Plumbing Design Review Consultant | Moderna MEP Design Review",
    seoDescription:
      "Independent plumbing design review covering water supply systems, hot and cold water distribution, pipe sizing, routing and fixture connections.",
  },
  "pipeline-design-review": {
    slug: "pipeline-design-review",
    path: "/pipeline-design-review",
    title: "Pipeline Design Review",
    navLabel: "Pipeline Design Review",
    icon: Waypoints,
    image: pipelineImg,
    imageAlt: "Parallel steel pipelines on pipe racks with flanged connections in a utility corridor",
    summary:
      "Review of pipeline routing, sizing, pressure and flow design, supports and connections, with routing conflicts identified.",
    intro: [
      "A pipeline is only as good as its route. Poor alignment, unsupported spans or an overlooked crossing can compromise an otherwise sound design.",
      "Our pipeline design review services examine the route, specification and hydraulic design together, and flag the conflicts that tend to surface only once installation is under way.",
    ],
    scope: [
      "Pipeline routing and alignment",
      "Pipe sizing and specification review",
      "Pressure and flow design assessment",
      "Pipe support and connection review",
      "Identification of routing conflicts",
    ],
    focus: [
      { title: "Route and alignment", text: "Routing reviewed for directness, crossings, level changes and conflicts with structure and other services." },
      { title: "Hydraulic design", text: "Pressure and flow design information assessed for consistency with pipe sizes and specifications shown." },
      { title: "Supports and connections", text: "Support spacing, anchor points and connection details reviewed for completeness and practicality." },
    ],
    benefits: [
      { title: "Conflicts found early", text: "Routing clashes are identified while they are still lines on a drawing." },
      { title: "Consistent specifications", text: "Sizes, materials and ratings are cross-checked across drawings and schedules." },
      { title: "Installation in mind", text: "Supports, access and jointing are considered from the installer's point of view." },
      { title: "Independent assessment", text: "Findings are reported without commercial interest in the outcome." },
    ],
    seoTitle: "Pipeline Design Review Services | Moderna MEP Design Review",
    seoDescription:
      "Independent pipeline design review: routing and alignment, pipe sizing and specification, pressure and flow assessment, supports and routing conflicts.",
  },
  "drainage-sewerage-review": {
    slug: "drainage-sewerage-review",
    path: "/drainage-sewerage-review",
    title: "Drainage & Sewerage Design Review",
    navLabel: "Drainage & Sewerage Review",
    icon: Waves,
    image: drainageImg,
    imageAlt: "Drainage pipes laid to fall in a trench beside a concrete manhole chamber",
    summary:
      "Review of soil, waste, rainwater and sewerage layouts, including slopes, manholes, inspection chambers and connections.",
    intro: [
      "Drainage works by gravity, and gravity does not negotiate. A few millimetres of fall lost across a drawing set can mean a system that never performs as intended.",
      "Our drainage design review follows each run from fixture or gully to the point of discharge, checking falls, levels, access points and connections along the way.",
    ],
    scope: [
      "Soil and waste drainage layouts",
      "Rainwater drainage systems",
      "Sewerage network review",
      "Drainage slope assessment",
      "Manhole and inspection chamber layouts",
      "Drainage connection and routing review",
    ],
    focus: [
      { title: "Falls and levels", text: "Slopes and invert levels reviewed along each run for continuity and achievable gradients." },
      { title: "Access for maintenance", text: "Manholes, inspection chambers and cleaning points assessed for position and spacing." },
      { title: "Connections and routing", text: "Junctions, changes of direction and crossings with structure and other services checked for conflicts." },
    ],
    benefits: [
      { title: "Performance by design", text: "Slope and level concerns are raised before trenches are dug." },
      { title: "Fewer buried problems", text: "Underground errors are among the most disruptive to fix; review reduces that risk." },
      { title: "Whole-network view", text: "Soil, waste, rainwater and sewerage are considered as connected systems." },
      { title: "Clear reporting", text: "Each observation identifies the run, location and concern in plain terms." },
    ],
    seoTitle: "Drainage Design Review & Sewerage Review | Moderna MEP Design Review",
    seoDescription:
      "Independent drainage and sewerage design review: soil and waste layouts, rainwater systems, slopes, manholes, inspection chambers and connections.",
  },
  "fire-safety-design-review": {
    slug: "fire-safety-design-review",
    path: "/fire-safety-design-review",
    title: "Fire Safety Design Review",
    navLabel: "Fire Safety Design Review",
    icon: Flame,
    image: fireImg,
    imageAlt: "Fire pump room with red fire water pipework, valves and pressure gauges",
    summary:
      "Review of fire protection drawings: fire water supply, sprinklers, hydrants, hose reels and pump room layouts.",
    intro: [
      "Fire protection systems must work first time, yet their drawings are often produced late and coordinated least.",
      "Our fire protection design review examines the fire water systems shown on the drawings for completeness, consistency and coordination with the building and its other services.",
    ],
    scope: [
      "Fire protection drawing review",
      "Fire water supply layouts",
      "Sprinkler system design review",
      "Hydrant and hose reel layouts",
      "Fire pump room layout review",
      "Coordination observations for fire protection systems",
    ],
    focus: [
      { title: "System completeness", text: "Fire water supply, risers, sprinklers, hydrants and hose reels reviewed as one connected system." },
      { title: "Layout and coverage", text: "Layouts assessed against the building arrangement for gaps, obstructions and inconsistencies between drawings." },
      { title: "Pump room and access", text: "Pump room arrangement, clearances and pipework routing reviewed for operation and maintenance." },
    ],
    benefits: [
      { title: "Coordination with the building", text: "Fire services are checked against ceilings, structure and other services." },
      { title: "Issues raised before installation", text: "Layout concerns are far simpler to resolve at design stage." },
      { title: "Support for your approval process", text: "A clearer drawing set helps your design team in its dealings with the relevant authorities." },
      { title: "Independent observations", text: "We report what the drawings show, without a commercial interest in equipment or installation." },
    ],
    note:
      "Our review provides independent technical observations. It does not constitute a statutory approval or fire authority certification, which remain with the relevant authorities and the appointed design team.",
    seoTitle: "Fire Protection Design Review | Moderna MEP Design Review",
    seoDescription:
      "Independent fire safety design review of fire protection drawings, fire water supply, sprinkler systems, hydrants, hose reels and fire pump rooms.",
  },
  "mep-coordination-review": {
    slug: "mep-coordination-review",
    path: "/mep-coordination-review",
    title: "MEP Coordination & Technical Review",
    navLabel: "MEP Coordination Review",
    icon: Layers,
    image: mepImg,
    imageAlt: "Coordinated ducts, cable trays and pipework in a ceiling void",
    summary:
      "Coordination review across mechanical, electrical and plumbing drawings to identify clashes, access issues and inconsistencies.",
    intro: [
      "Most site problems are not errors within one discipline. They occur where two disciplines meet: a duct through a beam, a pipe across a cable tray, a valve nobody can reach.",
      "As an MEP coordination consultant, we overlay the mechanical, electrical and plumbing drawings and read them the way the building will be built, floor by floor and shaft by shaft.",
    ],
    scope: [
      "Mechanical, Electrical and Plumbing drawing coordination",
      "Identification of service clashes",
      "Ceiling and shaft coordination",
      "Equipment access and maintenance clearance review",
      "Technical drawing consistency checks",
    ],
    focus: [
      { title: "Service clashes", text: "Crossings between ducts, pipes, cable containment and structure identified and located." },
      { title: "Ceilings and shafts", text: "Congested zones reviewed for whether the services shown can be installed in the space available." },
      { title: "Access and clearance", text: "Plant, valves and panels checked for the space needed to operate, maintain and replace them." },
    ],
    benefits: [
      { title: "Fewer clashes on site", text: "Conflicts are resolved on drawings rather than by cutting and re-routing." },
      { title: "Protected ceiling heights", text: "Congestion is identified before it forces last-minute compromises." },
      { title: "Maintainable buildings", text: "Access is treated as a design requirement, not an afterthought." },
      { title: "One coordinated view", text: "A multi-disciplinary review catches what single-discipline checks miss." },
    ],
    seoTitle: "MEP Coordination Consultant & Technical Review | Moderna MEP Design Review",
    seoDescription:
      "Independent MEP design review and coordination: service clash identification, ceiling and shaft coordination, access clearances and drawing consistency checks.",
  },
  "site-inspection": {
    slug: "site-inspection",
    path: "/site-inspection",
    title: "Site Inspection Services",
    navLabel: "Site Inspection",
    icon: ClipboardCheck,
    image: inspectionImg,
    imageAlt: "Engineer in a helmet and high-visibility vest comparing a drawing on a tablet with installed pipework",
    summary:
      "Independent site inspections that compare what has been installed with what was drawn, with structured inspection reporting.",
    intro: [
      "A sound design still depends on how it is installed. An independent construction inspection gives you an objective view of the work on site, measured against the drawings.",
      "We can offer independent site inspection services for plumbing, pipeline and drainage installations, subject to project scope and professional qualifications.",
    ],
    scope: [
      "Plumbing installation inspection",
      "Pipeline installation review",
      "Drainage installation inspection",
      "Drawing-versus-site verification",
      "Workmanship observations",
      "Inspection reporting",
    ],
    focus: [
      { title: "Drawing versus site", text: "Installed routes, sizes and positions compared with the current drawings, with deviations recorded." },
      { title: "Workmanship", text: "Jointing, supports, falls and general installation quality observed and documented." },
      { title: "Reporting", text: "Findings recorded by location with photographs and clear, practical observations." },
    ],
    benefits: [
      { title: "An objective record", text: "Inspection reports document the condition of the work at the time of the visit." },
      { title: "Issues caught before cover-up", text: "Concerns are easier to address before services are concealed." },
      { title: "Continuity with design review", text: "The same technical perspective follows the project from drawing to site." },
      { title: "Clear, located findings", text: "Observations are tied to a place on site and a reference on the drawing." },
    ],
    note:
      "Site inspection services are offered subject to project scope and professional qualifications, and are confirmed for each project before appointment.",
    seoTitle: "Independent Construction Inspection | Moderna MEP Design Review",
    seoDescription:
      "Independent site inspection services for plumbing, pipeline and drainage installations: drawing-versus-site verification, workmanship observations and reporting.",
  },
};

const reviewOrder: ServiceSlug[] = [
  "building-design-review",
  "plumbing-design-review",
  "pipeline-design-review",
  "drainage-sewerage-review",
  "fire-safety-design-review",
  "mep-coordination-review",
];

/** The six core design review services, in display order. */
export const reviewServices: Service[] = reviewOrder.map((slug) => services[slug]);
export const siteInspection = services["site-inspection"];
export const allServices: Service[] = [...reviewServices, siteInspection];
