import { BusinessPage, type BusinessPageConfig } from "../components/BusinessPage";
import network from "../assets/manpower/network.png";
import officeTeam from "../assets/manpower/office-team.png";
import recruitment from "../assets/manpower/recruitment.png";
import teamSilhouette from "../assets/manpower/team-silhouette.png";
import training from "../assets/manpower/training.png";
import workers from "../assets/manpower/workers.png";

const config: BusinessPageConfig = {
  kind: "manpower",
  companyLabel: "Manpower Company",
  eyebrow: "Conceptive Workforce Support · Doha, Qatar",
  title: "People. Performance.",
  titleAccent: "Professional service.",
  intro:
    "Responsive manpower coordination and workforce support for commercial, construction, facilities and industrial customers.",
  heroImage: workers,
  heroAlt: "Construction professionals wearing helmets and high-visibility safety clothing",
  promise: "The right people. Responsibly coordinated.",
  featureImage: officeTeam,
  featureAlt: "Professional office team collaborating around a meeting table",
  overviewTitle: "Workforce support.",
  overviewAccent: "Organized around your goals.",
  overview: [
    "Conceptive Trading and Contracting WLL supports clients by understanding operational requirements, coordinating workforce needs and maintaining clear communication between clients, workers and relevant service partners.",
    "Our approach is responsive, organized and compliance-led, with careful attention to role requirements, schedules, work locations and site expectations.",
  ],
  values: [
    { title: "Safety", text: "Safe working practices and site awareness." },
    { title: "Reliability", text: "Clear coordination, communication and follow-up." },
    { title: "Professionalism", text: "Respectful conduct and attention to instructions." },
    { title: "Compliance", text: "Respect for applicable Qatar requirements." },
  ],
  servicesTitle: "Workforce categories for your operation.",
  servicesIntro:
    "Personnel requirements are coordinated according to client needs, availability, qualifications and the company’s authorized activities.",
  services: [
    {
      title: "Construction & site support",
      text: "General and skilled helpers, masons, carpenters, steel fixers, painters and related roles.",
    },
    {
      title: "Equipment & plant support",
      text: "Qualified equipment operators and plant support personnel, where appropriately authorized.",
    },
    {
      title: "Facilities & maintenance",
      text: "Cleaning staff, housekeeping, building maintenance assistants and technicians.",
    },
    {
      title: "Logistics & warehouse",
      text: "Warehouse helpers, loading and unloading staff, store assistants and logistics support.",
    },
    {
      title: "Hospitality & service",
      text: "Stewards, kitchen helpers, service assistants and other operational support roles.",
    },
    {
      title: "Administrative support",
      text: "Office assistants, document controllers, coordinators and clerical support.",
    },
  ],
  audiencesTitle: "Industries we aim to support",
  audiences: [
    "Construction",
    "Infrastructure",
    "Civil works",
    "Facilities management",
    "Industrial operations",
    "Warehousing",
    "Logistics",
    "Hospitality",
    "Retail",
    "Commercial operations",
  ],
  gallery: [
    { src: training, alt: "Construction workers attending a practical safety briefing", label: "Site induction & training" },
    { src: recruitment, alt: "Professional selecting a candidate within a workforce network", label: "Candidate coordination" },
    { src: network, alt: "Digital workforce network connecting personnel", label: "Workforce planning" },
    { src: teamSilhouette, alt: "Silhouettes of a professional team in a modern office", label: "Professional support" },
  ],
  processTitle: "From requirement to ongoing support.",
  process: [
    {
      title: "Understand requirements",
      text: "Confirm roles, quantities, skills, location, schedule and expected duration.",
    },
    {
      title: "Coordinate workforce",
      text: "Align candidate or personnel needs with the client and authorized partners.",
    },
    {
      title: "Plan mobilization",
      text: "Support start dates, access, induction and required documentation.",
    },
    {
      title: "Manage communication",
      text: "Coordinate attendance, shifts and reporting arrangements as agreed.",
    },
    {
      title: "Provide ongoing support",
      text: "Stay responsive to workforce changes, replacements and evolving requirements.",
    },
  ],
  complianceTitle: "Health, safety and responsible compliance.",
  compliance:
    "Workforce services must follow the laws and regulations of the State of Qatar. Recruitment, labour supply, employment and deployment activities are undertaken only where the required licences, approvals and legal authority apply. Specialist personnel should hold relevant qualifications, permits and competency evidence, with site induction and PPE confirmed before work begins.",
  why: [
    "Client-focused coordination around scope and schedule",
    "Flexible planning for changing operational needs",
    "Clear attendance, communication and documentation",
    "Commitment to safety and professional conduct",
  ],
};

export function ManpowerPage() {
  return <BusinessPage config={config} />;
}
