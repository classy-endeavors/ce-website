import { FaqData, Step, Testimonial } from "@/types";

export const collegePartnerSteps: Step[] = [
  {
    number: "01",
    title: "Tell us about your campus",
    description:
      "Share your college profile, student audience, and the skills gap you want to close. We tailor every session to your department and academic calendar.",
  },
  {
    number: "02",
    title: "Pick a format that fits",
    description:
      "Choose a webinar, seminar, or hands-on workshop—virtual, on-campus, or hybrid. We align timing, duration, and depth with your goals.",
  },
  {
    number: "03",
    title: "We prepare industry content",
    description:
      "Our practitioners build agendas around real tools, workflows, and hiring expectations—not outdated textbook slides.",
  },
  {
    number: "04",
    title: "Host, engage, and follow up",
    description:
      "We deliver the session, keep students engaged, and share takeaways so your placement cell and faculty can continue the momentum.",
  },
];

export const collegePartnerFaqs: FaqData[] = [
  {
    question: "Who is this program for?",
    answer:
      "Engineering, computer science, IT, and related departments that want students exposed to modern industry practices beyond the academic syllabus. Placement cells and student clubs are welcome partners too.",
  },
  {
    question: "What formats do you offer?",
    answer:
      "We host webinars (remote, scalable), seminars (talk + Q&A), and workshops (hands-on labs). Sessions can run virtually, on campus, or in a hybrid setup based on your infrastructure and audience size.",
  },
  {
    question: "How long is a typical session?",
    answer:
      "Webinars usually run 45–60 minutes. Seminars are 60–90 minutes. Workshops range from half-day intensives to multi-day bootcamps depending on the topic and student level.",
  },
  {
    question: "Do you customize topics for our syllabus?",
    answer:
      "Yes. We review your curriculum outline and map sessions to gaps—AI tooling, Git collaboration, cloud foundations, portfolios, and career readiness are common starting points, but we adapt to your goals.",
  },
  {
    question: "Is there a cost to affiliate?",
    answer:
      "Affiliation starts with a discovery conversation. Pricing depends on format, audience size, and whether sessions are one-off or part of a semester series. Share your needs in the inquiry form and we will propose options.",
  },
  {
    question: "Can faculty sit in or co-facilitate?",
    answer:
      "Absolutely. We encourage faculty and placement officers to join so campus teams can reinforce the learning after the session ends.",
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
