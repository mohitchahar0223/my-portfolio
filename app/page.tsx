export default function Home() {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between bg-white/80 backdrop-blur px-8 py-4 shadow-sm">
        <a href="#top" className="text-lg font-semibold text-zinc-900">
          Mohit Chahar
        </a>
        <div className="hidden gap-6 text-sm font-medium text-zinc-600 sm:flex">
          <a href="#about" className="hover:text-zinc-900">About</a>
          <a href="#expertise" className="hover:text-zinc-900">Expertise</a>
          <a href="#experience" className="hover:text-zinc-900">Experience</a>
          <a href="#work" className="hover:text-zinc-900">Work</a>
          <a href="#contact" className="hover:text-zinc-900">Contact</a>
        </div>
      </nav>

      <main id="top" className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center pt-20">
        <p className="mb-4 text-sm font-medium tracking-wide text-zinc-500">
          ✦ WELCOME TO MY PORTFOLIO
        </p>
        <h1 className="max-w-3xl text-5xl font-bold leading-tight text-zinc-900 sm:text-6xl">
          Hi, I&apos;m Mohit.
        </h1>
        <h2 className="mt-4 max-w-2xl text-xl text-zinc-600">
          I bring 6 years of high-stakes operational discipline to building products that work.
        </h2>
        <p className="mt-6 max-w-xl text-base text-zinc-500">
          Former Indian Air Force employee turned Product Manager, with hands-on experience in AI product prototyping, data analytics, and systems that scale.
        </p>
        <div className="mt-8 flex gap-4">
          <a href="#work" className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-700">
            View My Work
          </a>
          <a href="#contact" className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100">
            Get In Touch
          </a>
        </div>
      </main>

      <section id="about" className="mx-auto max-w-3xl px-6 py-24">
        <p className="mb-2 text-sm font-medium tracking-wide text-zinc-500">
          A BIT ABOUT ME
        </p>
        <h2 className="mb-6 text-3xl font-bold text-zinc-900">
          From the Flight Line to the Product Roadmap
        </h2>
        <p className="mb-4 text-base leading-7 text-zinc-600">
          I spent more than 6 years in the Indian Air Force, working on aircraft engine
          maintenance, product and quality assurance. That environment taught me something most product
          management courses can&apos;t: how to make sound decisions under pressure, when the cost of
          getting it wrong is measured in more than missed deadlines.
        </p>
        <p className="mb-4 text-base leading-7 text-zinc-600">
          I led a digitization initiative that moved over 2,000 personnel off paper-based systems, and
          that project became my bridge into product thinking &mdash; understanding user friction,
          designing for adoption, and measuring what actually improved.
        </p>
        <p className="text-base leading-7 text-zinc-600">
          Today I&apos;m building a self-directed path into Product Management &mdash; combining that
          operational discipline with hands-on work in AI product prototyping and data analytics.
        </p>
      </section>
      <section id="experience" className="mx-auto max-w-3xl px-6 py-24">
        <p className="mb-2 text-sm font-medium tracking-wide text-zinc-500">
          CAREER
        </p>
        <h2 className="mb-12 text-3xl font-bold text-zinc-900">
          Experience
        </h2>

        <div className="mb-10 border-l-2 border-zinc-200 pl-6">
          <p className="text-sm text-zinc-500">2018 &ndash; 2026</p>
          <h3 className="mt-1 text-xl font-semibold text-zinc-900">
            Aircraft Engine Maintenance, Product management, Quality Assurance
          </h3>
          <p className="mt-1 text-sm font-medium text-zinc-600">Indian Air Force</p>
          <ul className="mt-4 space-y-2 text-base leading-7 text-zinc-600">
            <li>
              &bull; Led a digitization initiative moving 2,000+ personnel from paper-based
              defect logs to a digital system.
            </li>
            <li>
              &bull; Owned end-to-end product lifecycle for a large-scale digital transformation initiative- from problem discovery to launchreplacing
paper-based aircraft serviceability tracking with a digital solution; improved operational efficiency by 20%, cut
downtime by 15%, and drove 95% user adoption across squadrons.
            </li>
            <li>
              &bull; Conducted stakeholder research and requirements gathering to design a workforce planning framework deployed across
2,000+ personnel, enabling data-driven resource allocation and lifting unit productivity by 30%.
            </li>
            <li>
              &bull; Defined and shipped standardized operational workflows and SOPs, reducing average task handover time by 20%-
applying prioritization and process-design principles core to product operations.
            </li>
            <li>
              &bull; Owned full product lifecycle- QA, defect triage, and major overhauls, for mission-critical aircraft engine systems,
sustaining 90% fleet serviceability over 3 years with zero safety incidents.
            </li>
            <li>
              &bull; Maintained a zero-defect QA record across 50-100 inspections/month on mission-critical components, applying rootcause
analysis to drive corrective action and continuous improvement.
            </li>
            <li>
              &bull; Designed and delivered training programs for 80-120 personnel, driving 90%+ achievement of quarterly performance
standards; reduced non-compliance by ~35% through data-driven monitoring.
            </li>
            <li>
              &bull; Led planning and execution of 10+ community outreach programs reaching 2,000+ civilians, managing vendor, volunteer,
and logistics coordination.
            </li>
          </ul>
        </div>

        <div className="border-l-2 border-zinc-200 pl-6">
          <p className="text-sm text-zinc-500">2024 &ndash; Present</p>
          <h3 className="mt-1 text-xl font-semibold text-zinc-900">
            Self-Directed Product Management Portfolio
          </h3>
          <p className="mt-1 text-sm font-medium text-zinc-600">Independent</p>
          <ul className="mt-4 space-y-2 text-base leading-7 text-zinc-600">
            <li>
              &bull; Built product artifacts including PRDs and clickable prototypes.
            </li>
            <li>
              &bull; Developed AI tools including a RAG assistant and an AI tutor using
              the Gemini API.
            </li>
            <li>
              &bull; Ran Python/pandas analytics projects to practice data-driven product
              decision-making.
            </li>
          </ul>
        </div>
      </section>
      <section id="expertise" className="bg-zinc-50 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="mb-2 text-center text-sm font-medium tracking-wide text-zinc-500">
            SPECIALIZATIONS
          </p>
          <h2 className="mb-12 text-center text-3xl font-bold text-zinc-900">
            How I Work
          </h2>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-zinc-900">
                Operational Discipline
              </h3>
              <p className="text-sm leading-6 text-zinc-600">
                Quality assurance, root-cause analysis, high-stakes decision-making,
                process design, training &amp; compliance.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-zinc-900">
                AI Product Development
              </h3>
              <p className="text-sm leading-6 text-zinc-600">
                RAG assistants, LLM tooling via the Gemini API, prompt design,
                AI-assisted workflows.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-zinc-900">
                Product Thinking
              </h3>
              <p className="text-sm leading-6 text-zinc-600">
                PRDs, prototyping, feature prioritization, user-adoption design,
                digitization &amp; systems transformation.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-zinc-900">
                Data &amp; Analytics
              </h3>
              <p className="text-sm leading-6 text-zinc-600">
                Python, pandas, funnel and cohort analysis, metrics-driven
                decision-making.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="work" className="mx-auto max-w-5xl px-6 py-24">
        <p className="mb-2 text-sm font-medium tracking-wide text-zinc-500">
          SELECTED WORK
        </p>
        <h2 className="mb-12 text-3xl font-bold text-zinc-900">
          Featured Projects
        </h2>

        <div className="grid gap-8 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 p-6">
            <h3 className="mb-2 text-lg font-semibold text-zinc-900">
              LiveMargin &mdash; B2B SaaS PRD
            </h3>
            <p className="mb-4 text-sm leading-6 text-zinc-600">
              A complete product requirements document for a B2B SaaS margin-tracking
              tool, covering problem framing, user flows, and feature prioritization.
            </p>
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              PRD &middot; PRODUCT STRATEGY
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 p-6">
            <h3 className="mb-2 text-lg font-semibold text-zinc-900">
              Resolve &mdash; Dispute Resolution Prototype
            </h3>
            <p className="mb-4 text-sm leading-6 text-zinc-600">
              A clickable prototype for a Zomato-style dispute resolution flow,
              designed to reduce resolution time and improve user trust.
            </p>
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              PROTOTYPE &middot; UX FLOW
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 p-6">
            <h3 className="mb-2 text-lg font-semibold text-zinc-900">
              AI Tutor &mdash; Gemini API
            </h3>
            <p className="mb-4 text-sm leading-6 text-zinc-600">
              A self-built AI tutoring tool using Google&apos;s Gemini API, exploring
              conversational learning flows and prompt design.
            </p>
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              AI PRODUCT &middot; GEMINI API
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 p-6">
            <h3 className="mb-2 text-lg font-semibold text-zinc-900">
              Fintech Onboarding Funnel Analysis
            </h3>
            <p className="mb-4 text-sm leading-6 text-zinc-600">
              A synthetic analytics project built in Python and pandas, analyzing
              conversion funnels, channel segmentation, and cohort retention.
            </p>
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              ANALYTICS &middot; PYTHON
            </p>
          </div>
        </div>
      </section>
      <section id="contact" className="bg-zinc-900 px-6 py-24 text-center">
        <h2 className="mb-4 text-3xl font-bold text-white">
          Let&apos;s Build Something Together
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-base leading-7 text-zinc-300">
          Whether you&apos;re hiring a Product Manager or want to talk through an idea,
          I&apos;d love to hear from you.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:mohitchahar0223@gmail.com"
            className="rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
          >
            ✉️ Email me
          </a>
          <a
            href="https://www.linkedin.com/in/www.linkedin.com/in/mohitchahar0223/"
            className="rounded-full border border-zinc-600 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800"
          >
            🔗 LinkedIn
          </a>
          <a
            href="/resume.pdf"
            className="rounded-full border border-zinc-600 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800"
          >
            📄 Download Resume
          </a>
        </div>
        <p className="mt-16 text-xs text-zinc-500">
          © 2026 Mohit. All rights reserved.
        </p>
      </section>
    </>
  );
}