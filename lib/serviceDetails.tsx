/**
 * Content for the 6 service-detail pages. Every paragraph, bullet, FAQ Q/A,
 * and testimonial is lifted verbatim from the corresponding live page at
 * novamedco.com/<slug>/.
 *
 * Per-page share URLs (used for the inline "Auto Accident Help Center" link in the intro
 * paragraph) come from the source HTML's `<a href="share.google/...">Auto Accident Help Center</a>`
 * markup. The shared layout component renders this via {@link BrandHighlight}.
 *
 * The "We provide medical evaluation and treatment only. No legal advice."
 * disclaimer sits OUTSIDE the FAQ accordion on the source pages, so it lives
 * in its own `disclaimer` field rather than inside the accordion answer.
 */

import { BrandHighlight, ServicesLink } from "@/components/IntroLink";

export type Testimonial = {
  name: string;
  title: string;
  text: string;
};

export type ServiceDetail = {
  slug: string;
  title: string;
  /** Intro paragraph below the page title; ReactNode so we can embed links. */
  intro: React.ReactNode;
  badges: string[];
  /** "Why … Choose Auto Accident Help Center" feature cards (always 3) */
  features: Array<{ title: string; body: string }>;
  /** "Here's What to Do" bullet list */
  whatToDo: string[];
  /** Trailing paragraph below the "Here's What to Do" list */
  whatToDoTrailing: React.ReactNode;
  /** Symptoms / Injuries We Treat -- intro + bullet list */
  symptomsIntro: string;
  symptoms: string[];
  /** Accordion FAQ entries -- appears below the symptoms section */
  accordion: Array<{ question: string; answer: React.ReactNode }>;
  /** Standalone disclaimer rendered below the accordion */
  disclaimer: React.ReactNode;
  /** Three patient testimonials */
  testimonials: Testimonial[];
  /** Optional hero photo above the "Here's What to Do" list */
  heroPhoto?: string;
  /** Page meta description */
  metaDescription: string;
  /** TOC entries for the sidebar */
  toc: Array<{ label: string; href: string }>;
  /** Section heading: Symptoms */
  symptomsHeading: string;
  /** Section heading: Here's What to Do */
  whatToDoHeading: string;
  /** Section heading: Why Choose Auto Accident Help Center */
  whyHeading: string;
  /** Optional heading above the accordion section */
  accordionHeading?: string;
};

const DEFAULT_DISCLAIMER = (
  <>
    We provide <ServicesLink /> only. No legal advice.
  </>
);

export const serviceDetails: Record<string, ServiceDetail> = {
  "car-accident-injuries": {
    slug: "car-accident-injuries",
    title: "Car Accident Injuries Treated the Right Way",
    intro: (
      <>
        If you were injured in a car accident,{" "}
        <BrandHighlight href="https://share.google/SUwGViIcR9rWeId9l" />
        {" "}provides same-day medical evaluations and treatment for accident-related injuries
        only. We are not a general healthcare clinic.
      </>
    ),
    metaDescription:
      "Same-day medical care for car accident injuries in Southfield and Metro Detroit. Auto Accident Help Center treats accident injuries only, not general healthcare.",
    badges: [
      "Same-day accident injury evaluations",
      "Walk-ins welcome",
      "Michigan No-Fault (PIP) accepted",
      "Attorney-referred cases welcome",
      "Serving Southfield & Metro Detroit",
    ],
    whyHeading: "Why Accident Injury Patients Choose Auto Accident Help Center",
    features: [
      {
        title: "Accident-Only Focus",
        body: "We treat car accident injuries not routine medical conditions or primary care visits.",
      },
      {
        title: "No-Fault & Injury Experience",
        body: "Experienced with Michigan No-Fault (PIP) and attorney-referred injury cases.",
      },
      {
        title: "Same-Day Access",
        body: "Early evaluations help prevent injuries from worsening.",
      },
    ],
    whatToDoHeading: "Injured in a Car Accident? Here's What to Do",
    whatToDo: [
      "Get medically evaluated as soon as possible",
      "Do not ignore delayed symptoms",
      "Document your injuries properly",
      "Begin treatment early",
    ],
    whatToDoTrailing:
      "Auto Accident Help Center handles injury evaluations, treatment coordination, and documentation required for accident-related claims.",
    heroPhoto: "/images/service-pages/car-accident-hero.jpg",
    symptomsHeading: "Common Car Accident Injuries We Treat",
    symptomsIntro: "Car accident injuries vary based on impact and force.",
    symptoms: [
      "Whiplash and neck injuries",
      "Back pain after a crash",
      "Shoulder and joint injuries",
      "Headaches and nerve pain",
      "Soft tissue injuries",
      "Reduced range of motion",
    ],
    accordion: [
      {
        question: "Michigan No-Fault (PIP) Care for Car Accident Injuries",
        answer: (
          <>
            <p>
              Michigan No-Fault insurance allows accident victims to receive medical care
              regardless of fault.
            </p>
            <p className="mt-3">
              Auto Accident Help Center specializes in accident injury treatment under PIP.
            </p>
          </>
        ),
      },
    ],
    disclaimer: DEFAULT_DISCLAIMER,
    testimonials: [
      { name: "Kevin B.",  title: "Patient", text: `"My pain didn't show up right away. Auto Accident Help Center saw me the same day and explained everything."` },
      { name: "Amanda L.", title: "Patient", text: `"They documented my injuries correctly and helped me understand the process."` },
      { name: "Steven R.", title: "Patient", text: `"Straightforward and professional from day one."` },
    ],
    toc: [
      { label: "Why Accident Injury Patients Choose Auto Accident Help Center", href: "#why" },
      { label: "Injured in a Car Accident? Here's What to Do", href: "#what-to-do" },
      { label: "Common Car Accident Injuries We Treat", href: "#symptoms" },
      { label: "Michigan No-Fault (PIP) Care for Car Accident Injuries", href: "#pip" },
      { label: "Patient Stories", href: "#stories" },
      { label: "Locations", href: "#locations" },
    ],
  },

  "whiplash-after-a-crash": {
    slug: "whiplash-after-a-crash",
    title: "Whiplash After a Crash, Treated the Right Way.",
    intro: (
      <>
        Same-day medical evaluations for whiplash and neck injuries after a car accident.{" "}
        <BrandHighlight href="https://share.google/xBA0Ok41XBo9GG75e" /> is an accident and
        injury clinic, not a general healthcare provider.
      </>
    ),
    metaDescription:
      "Same-day evaluations for whiplash and neck injuries after a car accident. Auto Accident Help Center serves Southfield and Metro Detroit.",
    badges: [
      "Same-day whiplash evaluations",
      "No referral required",
      "Michigan No-Fault (PIP) accepted",
      "Attorney-referred cases welcome",
      "Serving Southfield & Metro Detroit",
    ],
    whyHeading: "Why Michigan Drivers Choose Auto Accident Help Center",
    features: [
      {
        title: "Accident-Focused Care",
        body: "We evaluate and treat whiplash caused by car accidents not routine neck pain or general medical issues.",
      },
      {
        title: "No-Fault Injury Experts",
        body: "Experienced with Michigan No-Fault (PIP) and attorney-referred injury cases.",
      },
      {
        title: "Same-Day Access",
        body: "Walk-ins and same-day appointments available after a crash.",
      },
    ],
    whatToDoHeading: "Whiplash After a Crash? Here's What to Do",
    whatToDo: [
      "Get medically evaluated as soon as possible",
      "Do not ignore neck pain or stiffness",
      "Document your injury properly",
      "Begin treatment before symptoms worsen",
    ],
    whatToDoTrailing: "",
    heroPhoto: "/images/service-pages/whiplash-hero.jpg",
    symptomsHeading: "Whiplash Symptoms We Treat",
    symptomsIntro: "Whiplash symptoms can appear immediately or days after a crash.",
    symptoms: [
      "Neck pain and stiffness",
      "Headaches after an accident",
      "Shoulder and upper back pain",
      "Whiplash / neck pain",
    ],
    accordion: [
      {
        question: "Michigan No-Fault (PIP) Treatment for Whiplash",
        answer: (
          <>
            <p>
              Michigan No-Fault insurance allows accident victims to receive medical care
              after a car accident regardless of fault.
            </p>
            <p className="mt-3">
              Auto Accident Help Center specializes in treating whiplash injuries under PIP and works directly
              with attorneys when needed.
            </p>
            <p className="mt-3">We accept:</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Michigan No-Fault (PIP)</li>
              <li>Attorney lien cases</li>
              <li>Workers&rsquo; compensation (when applicable)</li>
            </ul>
          </>
        ),
      },
    ],
    disclaimer: DEFAULT_DISCLAIMER,
    testimonials: [
      { name: "John D.",    title: "Patient", text: `"My neck pain showed up days later. Auto Accident Help Center got me evaluated the same day and handled everything."` },
      { name: "Lisa M.",    title: "Patient", text: `"They explained whiplash clearly and made sure my injury was documented correctly."` },
      { name: "Anthony R.", title: "Patient", text: `"Walked in after my accident and was seen right away. Simple and professional."` },
    ],
    toc: [
      { label: "Why Michigan Drivers Choose Auto Accident Help Center", href: "#why" },
      { label: "Whiplash After a Crash? Here's What to Do", href: "#what-to-do" },
      { label: "Whiplash Symptoms We Treat", href: "#symptoms" },
      { label: "Michigan No-Fault (PIP) Treatment for Whiplash", href: "#pip" },
      { label: "Patient Stories", href: "#stories" },
      { label: "Locations", href: "#locations" },
    ],
  },

  "back-pain-after-an-accident": {
    slug: "back-pain-after-an-accident",
    title: "Back Pain After an Accident, Evaluated Early",
    intro: (
      <>
        Back pain after a car accident or work injury can appear immediately or days later.{" "}
        <BrandHighlight href="https://share.google/SUwGViIcR9rWeId9l" /> provides same-day
        medical evaluations for accident-related back injuries, but not general healthcare.
      </>
    ),
    metaDescription:
      "Back pain after a car accident? Auto Accident Help Center offers same-day evaluations and accident-focused care in Southfield and Metro Detroit.",
    badges: [
      "Same-day back injury evaluations",
      "Walk-ins welcome",
      "Michigan No-Fault (PIP) accepted",
      "Attorney-referred cases welcome",
      "Serving Southfield & Metro Detroit",
    ],
    whyHeading: "Why Patients With Accident-Related Back Pain Choose Auto Accident Help Center",
    features: [
      {
        title: "Injury-Focused Care",
        body: "We evaluate back pain caused by accidents not chronic or routine back issues.",
      },
      {
        title: "No-Fault & Injury Experience",
        body: "Experienced with Michigan No-Fault (PIP), attorney-referred cases, and injury documentation.",
      },
      {
        title: "Same-Day Access",
        body: "Early evaluation helps prevent long-term complications.",
      },
    ],
    whatToDoHeading: "Back Pain After an Accident? Here's What to Do",
    whatToDo: [
      "Get medically evaluated as soon as possible",
      "Do not ignore stiffness or delayed pain",
      "Document your injury properly",
      "Begin treatment early",
    ],
    whatToDoTrailing:
      "Auto Accident Help Center handles back injury evaluations, treatment coordination, and medical documentation for accident-related claims.",
    heroPhoto: "/images/service-pages/back-pain-hero.jpg",
    symptomsHeading: "Common Back Pain Symptoms After an Accident",
    symptomsIntro: "Back pain can result from sudden impact, twisting, or force.",
    symptoms: [
      "Lower or upper back pain",
      "Muscle stiffness or spasms",
      "Pain when bending or moving",
      "Radiating pain into hips or legs",
      "Limited mobility",
      "Discomfort that worsens over time",
    ],
    accordion: [
      {
        question: "Michigan No-Fault (PIP) Care for Back Injuries",
        answer: (
          <>
            <p>
              Michigan No-Fault insurance allows accident victims to receive medical care
              regardless of fault.
            </p>
            <p className="mt-3">
              Auto Accident Help Center specializes in evaluating and treating back injuries under PIP.
            </p>
          </>
        ),
      },
    ],
    disclaimer: DEFAULT_DISCLAIMER,
    testimonials: [
      { name: "Thomas G.", title: "Patient", text: `"My back pain started days later. Auto Accident Help Center evaluated me quickly and explained everything."` },
      { name: "Linda S.",  title: "Patient", text: `"They took my pain seriously and handled the documentation properly."` },
      { name: "Eric P.",   title: "Patient", text: `"Simple process and same-day care when I needed it most."` },
    ],
    toc: [
      { label: "Why Patients With Accident-Related Back Pain Choose Auto Accident Help Center", href: "#why" },
      { label: "Back Pain After an Accident? Here's What to Do", href: "#what-to-do" },
      { label: "Common Back Pain Symptoms After an Accident", href: "#symptoms" },
      { label: "Michigan No-Fault (PIP) Care for Back Injuries", href: "#pip" },
      { label: "Patient Stories", href: "#stories" },
      { label: "Locations", href: "#locations" },
    ],
  },

  "what-to-do-after-a-car-accident": {
    slug: "what-to-do-after-a-car-accident",
    title: "What To Do After a Car Accident in Michigan",
    intro: (
      <>
        If you were injured in a car accident,{" "}
        <BrandHighlight href="https://share.google/rzb1jObk2JUFY4Aa8" /> provides same-day
        medical evaluations and injury treatment. We are an accident and injury clinic, not
        a general healthcare provider.
      </>
    ),
    metaDescription:
      "Step-by-step guidance and same-day evaluations after a car accident in Michigan. Auto Accident Help Center handles the medical side so you're not left guessing.",
    badges: [
      "Same-day accident injury evaluations",
      "Walk-ins welcome",
      "Michigan No-Fault (PIP) accepted",
      "Attorney-referred cases welcome",
      "Serving Southfield & Metro Detroit",
    ],
    whyHeading: "Why Accident Victims Choose Auto Accident Help Center",
    features: [
      {
        title: "Clear Next Steps",
        body: "We guide you through what to do medically after a car accident, from evaluation to treatment.",
      },
      {
        title: "No-Fault & Injury Experts",
        body: "Experienced with Michigan No-Fault (PIP), attorney-referred cases, and injury documentation.",
      },
      {
        title: "Same-Day Access",
        body: "Immediate evaluations help prevent symptoms from worsening.",
      },
    ],
    whatToDoHeading: "Injured After a Car Accident? Here's What to Do",
    whatToDo: [
      "Get medically evaluated as soon as possible -- even mild symptoms can signal serious injury.",
      "Do not wait for pain to worsen -- whiplash, back pain, and nerve issues often appear days later.",
      "Document your injuries properly -- medical documentation is critical for PIP and injury claims.",
      "Begin treatment early -- early care supports recovery and protects your case.",
    ],
    whatToDoTrailing:
      "Auto Accident Help Center handles the medical side of your accident injury, so you're not left guessing.",
    heroPhoto: "/images/service-pages/what-to-do-hero.jpg",
    symptomsHeading: "Common Symptoms After a Car Accident",
    symptomsIntro: "Many accident injuries are not immediately obvious.",
    symptoms: [
      "Neck pain or stiffness",
      "Back pain after a crash",
      "Headaches or dizziness",
      "Shoulder or joint pain",
      "Numbness or tingling",
      "Limited mobility",
    ],
    accordion: [
      {
        question: "Michigan No-Fault (PIP) Medical Care After an Accident",
        answer: (
          <>
            <p>
              Michigan&rsquo;s No-Fault insurance allows accident victims to receive medical
              treatment regardless of who caused the crash.
            </p>
            <p className="mt-3">
              Auto Accident Help Center specializes in accident-related injury care and PIP documentation.
            </p>
            <p className="mt-3">We accept:</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Michigan No-Fault (PIP)</li>
              <li>Attorney lien cases</li>
              <li>Workers&rsquo; compensation (when applicable)</li>
            </ul>
          </>
        ),
      },
    ],
    disclaimer: DEFAULT_DISCLAIMER,
    testimonials: [
      { name: "Mark T.",  title: "Patient", text: `"I didn't know what to do after my crash. Auto Accident Help Center explained everything and saw me the same day."` },
      { name: "Emily R.", title: "Patient", text: `"My pain started days later. They told me exactly what steps to take."` },
      { name: "Jason L.", title: "Patient", text: `"Simple process, clear communication, and no confusion."` },
    ],
    toc: [
      { label: "Why Accident Victims Choose Auto Accident Help Center", href: "#why" },
      { label: "Injured After a Car Accident? Here's What to Do", href: "#what-to-do" },
      { label: "Common Symptoms After a Car Accident", href: "#symptoms" },
      { label: "Michigan No-Fault (PIP) Medical Care", href: "#pip" },
      { label: "Patient Stories", href: "#stories" },
      { label: "Locations", href: "#locations" },
    ],
  },

  "michigan-no-fault-pip-medical-care": {
    slug: "michigan-no-fault-pip-medical-care",
    title: "Michigan No-Fault (PIP) Medical Care After an Accident",
    intro: (
      <>
        Injured in a car accident?{" "}
        <BrandHighlight href="https://share.google/rzb1jObk2JUFY4Aa8" /> provides same-day
        medical evaluations and treatment for Michigan No-Fault (PIP) injury cases. We are
        an accident and injury clinic, not a general healthcare provider.
      </>
    ),
    metaDescription:
      "Michigan No-Fault (PIP) medical care after a car accident. Auto Accident Help Center serves Southfield and Metro Detroit with same-day evaluations.",
    badges: [
      "Michigan No-Fault (PIP) accepted",
      "Same-day injury evaluations",
      "Attorney-referred cases welcome",
      "Walk-ins available",
      "Serving Southfield & Metro Detroit",
    ],
    whyHeading: "Why Michigan Accident Victims Choose Auto Accident Help Center",
    features: [
      {
        title: "PIP-Focused Care",
        body: "We specialize in Michigan No-Fault injury cases and understand what documentation is required.",
      },
      {
        title: "Attorney-Friendly Clinic",
        body: "We work directly with personal injury attorneys when needed to support PIP claims.",
      },
      {
        title: "Same-Day Access",
        body: "Immediate evaluations help protect both your health and your claim.",
      },
    ],
    whatToDoHeading: "Injured in a Car Accident? Here's What to Do",
    whatToDo: [
      "Get medically evaluated as soon as possible",
      "Open a Michigan No-Fault (PIP) claim",
      "Document your injuries properly",
      "Begin treatment before symptoms worsen",
    ],
    whatToDoTrailing:
      "Auto Accident Help Center handles injury evaluations, treatment coordination, and medical documentation for PIP cases.",
    heroPhoto: "/images/service-pages/pip-hero.jpg",
    symptomsHeading: "Accident Injuries We Treat Under PIP",
    symptomsIntro:
      "Michigan No-Fault allows coverage for medically necessary treatment after a car accident.",
    symptoms: [
      "Whiplash and neck injuries",
      "Back pain after a crash",
      "Joint and shoulder injuries",
      "Headaches and nerve pain",
      "Soft tissue injuries",
      "Limited mobility after an accident",
    ],
    accordion: [
      {
        question: "What Is PIP?",
        answer:
          "Personal Injury Protection (PIP) allows accident victims to receive medical care regardless of who caused the accident.",
      },
      {
        question: "What Auto Accident Help Center Helps With",
        answer: (
          <ul className="list-disc space-y-1 pl-6">
            <li>Medical evaluations</li>
            <li>Treatment coordination</li>
            <li>Injury documentation</li>
            <li>Communication with attorneys when required</li>
          </ul>
        ),
      },
    ],
    disclaimer: DEFAULT_DISCLAIMER,
    testimonials: [
      { name: "Daniel S.", title: "Patient", text: `"I didn't know how PIP worked. Auto Accident Help Center explained everything and handled my care quickly."` },
      { name: "Rachel K.", title: "Patient", text: `"They documented my injuries properly and coordinated everything."` },
      { name: "Brian M.",  title: "Patient", text: `"Same-day visit and clear communication throughout."` },
    ],
    toc: [
      { label: "Why Michigan Accident Victims Choose Auto Accident Help Center", href: "#why" },
      { label: "Injured in a Car Accident? Here's What to Do", href: "#what-to-do" },
      { label: "Accident Injuries We Treat Under PIP", href: "#symptoms" },
      { label: "How Michigan No-Fault (PIP) Medical Care Works", href: "#pip" },
      { label: "Patient Stories", href: "#stories" },
      { label: "Locations", href: "#locations" },
    ],
  },

  "work-injury-treatment": {
    slug: "work-injury-treatment",
    title: "Work Injury Treatment, Made Simple.",
    intro: (
      <>
        Same-day medical evaluations for work-related injuries in Southfield and Metro
        Detroit.{" "}
        <BrandHighlight href="https://share.google/xBA0Ok41XBo9GG75e" /> treats workers&rsquo;
        compensation and{" "}
        <a href="#symptoms" className="text-[#c44545] hover:underline">injury cases</a>{" "}
        only, not general healthcare.
      </>
    ),
    metaDescription:
      "Same-day work injury evaluations and workers' compensation care in Southfield and Metro Detroit.",
    badges: [
      "Same-day injury evaluations",
      "Dedicated injury care coordination",
      "No referral required",
      "Serving Southfield & Metro Detroit (30-40 miles)",
      "Workers' compensation accepted",
    ],
    whyHeading: "Why Michigan Workers Choose Auto Accident Help Center",
    features: [
      {
        title: "One Team, Clear Plan",
        body: "Injury evaluations, treatment coordination, and documentation all aligned with your workers' compensation case.",
      },
      {
        title: "Work Injury Experts",
        body: "Focused care for job-related injuries, not routine medical visits or primary care.",
      },
      {
        title: "Same-Day Access",
        body: "Walk-ins and same-day appointments available for work injuries that need immediate attention.",
      },
    ],
    whatToDoHeading: "What To Do After a Work Injury",
    whatToDo: [
      "Seek medical evaluation as soon as possible",
      "Report the injury to your employer",
      "Begin treatment before symptoms worsen",
      "Ensure proper documentation for your workers' comp claim",
    ],
    whatToDoTrailing: (
      <>
        At <BrandHighlight href="https://share.google/xBA0Ok41XBo9GG75e">Auto Accident Help Center</BrandHighlight>, we handle the medical side of your work injury so you can focus on recovery.
      </>
    ),
    heroPhoto: "/images/service-pages/work-injury-hero.jpg",
    symptomsHeading: "Work-Related Injuries We Treat",
    symptomsIntro: "Non-routine, injury-focused medical care only.",
    symptoms: [
      "Back pain from lifting or repetitive motion",
      "Neck and shoulder injuries",
      "Joint pain and limited mobility",
      "Muscle strains and sprains",
      "Slip & fall injuries at work",
      "Nerve pain and radiating discomfort",
    ],
    accordionHeading: "Workers' Compensation Injury Treatment",
    accordion: [
      {
        question: "Who Is This For?",
        answer:
          "Employees injured on the job who need medical evaluation and treatment under workers' compensation.",
      },
      {
        question: "What Auto Accident Help Center Helps With",
        answer: (
          <ul className="list-disc space-y-1 pl-6">
            <li>Injury evaluations</li>
            <li>Treatment coordination</li>
            <li>Medical documentation</li>
            <li>Communication when required</li>
          </ul>
        ),
      },
    ],
    disclaimer: DEFAULT_DISCLAIMER,
    testimonials: [
      { name: "Sarah M.",   title: "Patient", text: `"I didn't know what to do after getting hurt at work. They handled everything from evaluation to next steps."` },
      { name: "Michael R.", title: "Patient", text: `"Same-day appointment, clear plan, and no confusion. Exactly what I needed after my injury."` },
      { name: "John D.",    title: "Patient", text: `"Auto Accident Help Center made the process simple. I was evaluated quickly and everything was documented properly for my work injury."` },
    ],
    toc: [
      { label: "Why Michigan Workers Choose Auto Accident Help Center", href: "#why" },
      { label: "What To Do After a Work Injury", href: "#what-to-do" },
      { label: "Work-Related Injuries We Treat", href: "#symptoms" },
      { label: "Workers' Compensation Injury Treatment", href: "#pip" },
      { label: "Patient Stories", href: "#stories" },
      { label: "Our Clinic Locations", href: "#locations" },
    ],
  },
};

export type ServiceSlug = keyof typeof serviceDetails;
