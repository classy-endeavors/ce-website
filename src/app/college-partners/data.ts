import { FaqData, Step } from "@/types";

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
  {
    id: "1h",
    label: "1 hour",
    agenda: "A focused conversation on the questions your students bring.",
  },
  {
    id: "3h",
    label: "3 hours",
    agenda: "More time for follow-up questions across several topics.",
  },
  {
    id: "5h",
    label: "5 hours",
    agenda: "A longer paid session for a deeper discussion with the team.",
  },
  {
    id: "full_day",
    label: "Full day",
    agenda: "A paid full-day session, digital or on campus.",
  },
] as const;

export type SessionMode = (typeof sessionModes)[number]["id"];
export type SessionDuration = (typeof sessionDurations)[number]["id"];

export function sessionPrice(mode: string, duration: string): "free" | "paid" {
  if (mode === "digital" && (duration === "1h" || duration === "3h")) return "free";
  return "paid";
}

export const audiences = [
  {
    title: "College students",
    description:
      "Ask practitioners how teams use technology at work, and what is changing next.",
  },
  {
    title: "Student clubs",
    description:
      "Book a session for a coding club, AI club, or department group.",
  },
  {
    title: "Faculty",
    description:
      "Bring a batch together so students can ask questions beyond the lecture.",
  },
  {
    title: "Placement cells",
    description:
      "Give final-year students a direct conversation about tools, portfolios, and careers.",
  },
] as const;

export const sessionLogistics = [
  {
    title: "Digital sessions",
    description:
      "The session happens online. We confirm the meeting details on Discord after you book.",
  },
  {
    title: "Physical sessions",
    description:
      "The team visits your campus. Every physical session is paid. Contact us for pricing.",
  },
  {
    title: "After you book",
    description:
      "The team receives the booking on Discord and connects with your college there to confirm timing.",
  },
] as const;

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
    question: "What is College Partners?",
    answer:
      "College Partners is a booked session where college students ask the Classy Endeavors team about technology and the future. Colleges, clubs, and faculty can book a session for their students.",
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
    question: "What happens in each session length?",
    answer:
      "A 1-hour session is a focused conversation on the questions students bring. A 3-hour session leaves more time for follow-up across several topics. A 5-hour or full-day session is a longer paid discussion with the team.",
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
  {
    question: "What should we prepare?",
    answer:
      "Share roughly how many students will join and the questions they care about. For a digital session, we confirm the meeting details on Discord. For a physical session, we confirm the campus visit and pricing before the date.",
  },
];

export const sampleTopics = [
  {
    title: "AI tools at work",
    description:
      "How practitioners use AI assistants, prompt workflows, and evaluation habits on real projects.",
    questions: [
      "How do teams actually use AI assistants on a project?",
      "What should students practice before using AI at work?",
    ],
  },
  {
    title: "Git and team workflows",
    description:
      "Branching, pull requests, code review, and collaboration patterns used by shipping product teams.",
    questions: [
      "How does a pull request work on a real team?",
      "What does a useful code review look like?",
    ],
  },
  {
    title: "Portfolio building",
    description:
      "What hiring managers look for: project storytelling, README quality, demos, and evidence of ownership.",
    questions: [
      "What makes a student project worth showing?",
      "How should a README explain the work?",
    ],
  },
  {
    title: "Cloud basics",
    description:
      "Foundational cloud concepts, deployment mental models, and how apps run in production.",
    questions: [
      "What happens after code leaves a laptop?",
      "Why do teams deploy to the cloud?",
    ],
  },
  {
    title: "Career readiness",
    description:
      "Interview signals, resume framing for tech roles, and how to translate academic projects into industry language.",
    questions: [
      "How do I talk about a college project in an interview?",
      "What do hiring teams look for besides marks?",
    ],
  },
];
