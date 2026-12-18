import { FaqData, Step, Testimonial } from "@/types";

export const sessionModes = [
  {
    id: "digital",
    label: "Digital",
    summary: "Online. Students ask the team about technology and what comes next.",
  },
  {
    id: "physical",
    label: "Physical",
    summary: "On your campus. The team visits the college in person.",
  },
] as const;

export const sessionDurations = [
  { id: "1h", label: "1 hour" },
  { id: "3h", label: "3 hours" },
  { id: "5h", label: "5 hours" },
  { id: "full_day", label: "Full day" },
] as const;

export type SessionMode = (typeof sessionModes)[number]["id"];
export type SessionDuration = (typeof sessionDurations)[number]["id"];

export function sessionPrice(mode: string, duration: string): "free" | "paid" {
  if (mode === "digital" && (duration === "1h" || duration === "3h")) return "free";
  return "paid";
}

export const collegePartnerSteps: Step[] = [
  {
    number: "01",
    title: "Tell us who is coming",
    description:
      "A student group, faculty member, or placement cell shares the college name and what students want to ask.",
  },
  {
    number: "02",
    title: "Pick digital or physical",
    description:
      "Choose 1 hour, 3 hours, 5 hours, or a full day. Digital sessions of 1 hour and 3 hours are free. Everything else is paid.",
  },
  {
    number: "03",
    title: "Connect on Discord",
    description:
      "We send the booking to the Classy Endeavors team and connect you on Discord so questions and timing stay in one place.",
  },
  {
    number: "04",
    title: "Hold the session",
    description:
      "Students talk with the team about technology and the future. For paid lengths, we confirm the price before the date.",
  },
];

export const collegePartnerFaqs: FaqData[] = [
  {
    question: "What is Classy Connect?",
    answer:
      "Classy Connect is where college students ask the Classy Endeavors team about technology and the future. Colleges, clubs, and faculty can book a session for their students.",
  },
  {
    question: "Which sessions are free?",
    answer:
      "Digital sessions of 1 hour and 3 hours are free. Digital sessions of 5 hours or a full day, and every physical session, are paid. Contact us for pricing on paid sessions.",
  },
  {
    question: "What is the difference between digital and physical?",
    answer:
      "Digital sessions happen online. Physical sessions happen on your campus. Both are offered for 1 hour, 3 hours, 5 hours, or a full day.",
  },
  {
    question: "How do we connect on Discord?",
    answer:
      "Submit the booking form. The team receives the details on Discord and will connect your college there so you can coordinate the session.",
  },
  {
    question: "Who can book?",
    answer:
      "College students, student clubs, faculty, and placement cells. Tell us the college name and who we should contact.",
  },
  {
    question: "What can students ask?",
    answer:
      "Technology and where it is heading: AI at work, how teams build software, cloud, portfolios, and careers. We shape the conversation around the questions your students bring.",
  },
];

/**
 * TODO: Replace placeholder testimonials with real quotes from partner colleges
 * once affiliations are live. Keep author/position accurate; do not invent claims.
 */
export const collegePartnerTestimonials: Testimonial[] = [
  {
    rating: 5,
    // TODO: Replace with verified college partner testimonial
    text: "TODO: Placeholder — Our students finally saw how industry teams actually ship software. The session bridged years of syllabus lag in a single afternoon.",
    author: "TODO: Partner name",
    position: "TODO: Role, College name",
  },
  {
    rating: 5,
    // TODO: Replace with verified college partner testimonial
    text: "TODO: Placeholder — The Git and portfolio workshops gave our final-year batch confidence before placement drives. Practical, clear, and immediately useful.",
    author: "TODO: Partner name",
    position: "TODO: Role, College name",
  },
  {
    rating: 5,
    // TODO: Replace with verified college partner testimonial
    text: "TODO: Placeholder — Hosting Classy Endeavors webinars helped us modernize career readiness without rewriting an entire curriculum overnight.",
    author: "TODO: Partner name",
    position: "TODO: Role, College name",
  },
];

export const sampleTopics = [
  {
    title: "AI tools at work",
    description:
      "How practitioners use AI assistants, prompt workflows, and evaluation habits on real projects—beyond classroom demos.",
  },
  {
    title: "Git and team workflows",
    description:
      "Branching, pull requests, code review etiquette, and collaboration patterns used by shipping product teams.",
  },
  {
    title: "Portfolio building",
    description:
      "What hiring managers look for: project storytelling, README quality, demos, and evidence of ownership.",
  },
  {
    title: "Cloud basics",
    description:
      "Foundational cloud concepts, deployment mental models, and how apps actually run in production environments.",
  },
  {
    title: "Career readiness",
    description:
      "Interview signals, resume framing for tech roles, and how to translate academic projects into industry language.",
  },
];

export const offerings = [
  {
    title: "Webinars",
    description:
      "Live virtual sessions that scale across departments. Ideal for awareness topics, guest talks, and campus-wide reach.",
    image: "/images/college-partners/speaker-presentation.jpg",
    alt: "Speaker presenting to a seated audience at a professional seminar",
  },
  {
    title: "Seminars",
    description:
      "Focused talks with structured Q&A. Great for connecting syllabus units to how industry solves the same problems today.",
    image: "/images/college-partners/workshop-session.jpg",
    alt: "Professionals collaborating around a table during a workshop session",
  },
  {
    title: "Workshops",
    description:
      "Hands-on labs where students practice tools and workflows used on the job—Git, AI tooling, cloud basics, and more.",
    image: "/images/college-partners/coding-collaboration.jpg",
    alt: "Students collaborating on laptops during a coding session",
  },
];

export const syllabusVsIndustry = [
  {
    syllabus: "Theory-heavy lectures with limited tooling exposure",
    industry: "Daily use of modern AI, cloud, and collaboration tools",
  },
  {
    syllabus: "Solo assignments and textbook exercises",
    industry: "Team workflows, code review, and shared ownership",
  },
  {
    syllabus: "Outdated stacks and exam-oriented prep",
    industry: "Shipping products with current frameworks and practices",
  },
  {
    syllabus: "Little guidance on portfolios or hiring signals",
    industry: "Demonstrable projects and clear career storytelling",
  },
];
