export default function Home() {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between bg-zinc-950/80 backdrop-blur px-8 py-4">
        <a href="#top" className="text-lg font-semibold text-white">
          Mohit Chahar
        </a>
        <div className="hidden gap-6 text-sm font-medium text-zinc-300 sm:flex">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#expertise" className="hover:text-white">Expertise</a>
          <a href="#experience" className="hover:text-white">Experience</a>
          <a href="#work" className="hover:text-white">Work</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
        
        <a
          href="/resume.pdf"
          className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          Resume
        </a>
      </nav>

      <main id="top" className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 pt-20 sm:flex-row sm:justify-between sm:px-16">
        <div className="max-w-xl text-center sm:text-left">
          <p className="mb-4 inline-block rounded-full border border-zinc-700 px-4 py-1 text-sm font-medium text-zinc-300">
            ✦ WELCOME TO MY PORTFOLIO
          </p>
          <h1 className="text-5xl font-bold leading-tight text-white sm:text-6xl">
            Hi, I&apos;m
          </h1>
          <h1 className="text-5xl font-bold leading-tight text-white sm:text-6xl">
            Mohit.
          </h1>
          <h2 className="mt-4 text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-400">
            I bring discipline to product.
          </h2>
          <p className="mt-6 text-base leading-7 text-zinc-400">
            Former Indian Air Force employee turned Product Manager, with hands-on
            experience in AI product prototyping, data analytics, and systems that scale.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 sm:justify-start">
            <a href="#work" className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-medium text-white hover:opacity-90">
              View My Work
            </a>
            <a href="#contact" className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-900">
              Get In Touch
            </a>
          </div>
        </div>

        <div className="mt-16 sm:mt-0">
          <img
            src="/photo.jpg"
            alt="Mohit"
            className="h-64 w-64 rounded-2xl object-cover sm:h-80 sm:w-80"
          />
        </div>
      </main>

      <section id="about" className="bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-2 text-sm font-medium tracking-wide text-violet-400">
            A BIT ABOUT ME
          </p>
          <h2 className="mb-6 text-3xl font-bold text-white">
            From the Flight Line to the Product Roadmap
          </h2>
          <p className="mb-4 text-base leading-7 text-zinc-400">
            I spent more than 6 years in the Indian Air Force, working on aircraft engine
            maintenance, product and quality assurance. That environment taught me something
            most product management courses can&apos;t: how to make sound decisions under
            pressure, when the cost of getting it wrong is measured in more than missed
            deadlines.
          </p>
          <p className="mb-4 text-base leading-7 text-zinc-400">
            I led a digitization initiative that moved over 2,000 personnel off paper-based
            systems, and that project became my bridge into product thinking &mdash;
            understanding user friction, designing for adoption, and measuring what actually
            improved.
          </p>
          <p className="text-base leading-7 text-zinc-400">
            Today I&apos;m building a self-directed path into Product Management &mdash;
            combining that operational discipline with hands-on work in AI product
            prototyping and data analytics.
          </p>
        </div>
      </section>
      <section id="experience" className="bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-2 text-sm font-medium tracking-wide text-violet-400">
            CAREER
          </p>
          <h2 className="mb-12 text-3xl font-bold text-white">
            Experience
          </h2>

          <div className="mb-10 border-l-2 border-zinc-800 pl-6">
            <p className="text-sm text-zinc-500">2018 &ndash; 2026</p>
            <h3 className="mt-1 text-xl font-semibold text-white">
            Aircraft Engine Maintenance, Product management, Quality Assurance
          </h3>
            <p className="mt-1 text-sm font-medium text-zinc-400">Indian Air Force</p>
            <ul className="mt-4 space-y-2 text-base leading-7 text-zinc-400">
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

        <div className="border-l-2 border-zinc-800 pl-6">
            <p className="text-sm text-zinc-500">2024 &ndash; Present</p>
            <h3 className="mt-1 text-xl font-semibold text-white">
            Self-Directed Product Management Portfolio
          </h3>
          <p className="mt-1 text-sm font-medium text-zinc-400">Independent</p>
            <ul className="mt-4 space-y-2 text-base leading-7 text-zinc-400">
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
      </div>
      </section>
      <section id="expertise" className="bg-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="mb-2 text-center text-sm font-medium tracking-wide text-violet-400">
            SPECIALIZATIONS
          </p>
          <h2 className="mb-12 text-center text-3xl font-bold text-white">
            How I Work
          </h2>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <h3 className="mb-3 text-lg font-semibold text-white">
                Operational Discipline
              </h3>
              <p className="text-sm leading-6 text-zinc-400">
                Quality assurance, root-cause analysis, high-stakes decision-making,
                process design, training &amp; compliance.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <h3 className="mb-3 text-lg font-semibold text-white">
                AI Product Development
              </h3>
              <p className="text-sm leading-6 text-zinc-400">
                RAG assistants, LLM tooling via the Gemini API, prompt design,
                AI-assisted workflows.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <h3 className="mb-3 text-lg font-semibold text-white">
                Product Thinking
              </h3>
              <p className="text-sm leading-6 text-zinc-400">
                PRDs, prototyping, feature prioritization, user-adoption design,
                digitization &amp; systems transformation.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <h3 className="mb-3 text-lg font-semibold text-white">
                Data &amp; Analytics
              </h3>
              <p className="text-sm leading-6 text-zinc-400">
                Python, pandas, funnel and cohort analysis, metrics-driven
                decision-making.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="bg-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="mb-2 text-sm font-medium tracking-wide text-violet-400">
            SELECTED WORK
          </p>
          <h2 className="mb-12 text-3xl font-bold text-white">
            Featured Projects
          </h2>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">
                LiveMargin &mdash; B2B SaaS PRD
              </h3>
              <p className="mb-4 text-sm leading-6 text-zinc-400">
                A complete product requirements document for a B2B SaaS margin-tracking
                tool, covering problem framing, user flows, and feature prioritization.
              </p>
              <p className="text-xs font-medium tracking-wide text-violet-400">
                PRD &middot; PRODUCT STRATEGY
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">
                Resolve &mdash; Dispute Resolution Prototype
              </h3>
              <p className="mb-4 text-sm leading-6 text-zinc-400">
                A clickable prototype for a Zomato-style dispute resolution flow,
                designed to reduce resolution time and improve user trust.
              </p>
              <p className="text-xs font-medium tracking-wide text-violet-400">
                PROTOTYPE &middot; UX FLOW
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">
                AI Tutor &mdash; Gemini API
              </h3>
              <p className="mb-4 text-sm leading-6 text-zinc-400">
                A self-built AI tutoring tool using Google&apos;s Gemini API, exploring
                conversational learning flows and prompt design.
              </p>
              <p className="text-xs font-medium tracking-wide text-violet-400">
                AI PRODUCT &middot; GEMINI API
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">
                Fintech Onboarding Funnel Analysis
              </h3>
              <p className="mb-4 text-sm leading-6 text-zinc-400">
                A synthetic analytics project built in Python and pandas, analyzing
                conversion funnels, channel segmentation, and cohort retention.
              </p>
              <p className="text-xs font-medium tracking-wide text-violet-400">
                ANALYTICS &middot; PYTHON
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="bg-zinc-950 px-6 py-24 text-center">
        <h2 className="mb-4 text-3xl font-bold text-white">
          Let&apos;s Build Something Together
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-base leading-7 text-zinc-400">
          Whether you&apos;re hiring a Product Manager or want to talk through an idea,
          I&apos;d love to hear from you.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:mohitchahar0223@gmail.com"
            className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-medium text-white hover:opacity-90"
          >
            ✉️ Email me
          </a>
          <a
            href="https://www.linkedin.com/in/www.linkedin.com/in/mohitchahar0223/"
            className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-900"
          >
            🔗 LinkedIn
          </a>
          <a
            href="/resume.pdf"
            className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-900"
          >
            📄 Download Resume
          </a>
        </div>
        <p className="mt-16 text-xs text-zinc-600">
          © 2026 Mohit. All rights reserved.
        </p>
      </section>
    </>
  );
}