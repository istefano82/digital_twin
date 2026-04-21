import DigitalTwinChat from "@/components/DigitalTwinChat";

export default function Home() {
  const journey = [
    {
      role: "Technical Lead",
      company: "CloudSigma",
      period: "2022 - Present",
      impact:
        "Leading distributed backend teams and delivering resilient billing and payment infrastructure for enterprise cloud operations across Europe.",
    },
    {
      role: "Senior Software Engineer",
      company: "CloudSigma",
      period: "2020 - Present",
      impact:
        "Designing Python microservices and event-driven systems with observability-first architecture, secure identity, and multi-tenant scalability.",
    },
    {
      role: "Software Developer / Technical Lead",
      company: "Strypes",
      period: "2015 - 2020",
      impact:
        "Built core backend systems while growing into leadership through architecture ownership, team enablement, and production excellence.",
    },
  ];

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 text-slate-100 md:px-10 lg:px-12">
      <header className="panel neon-edge rounded-2xl px-6 py-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Ivaylo Stefanov</p>
            <h1 className="mt-2 text-3xl font-semibold md:text-4xl">
              <span className="metal-gradient">Enterprise Engineering. Sharp Edge.</span>
            </h1>
          </div>
          <a
            href="https://www.linkedin.com/in/ivaylo-stefanov-933370a0"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-5 py-2 text-sm font-semibold text-slate-100 hover:border-cyan-300 hover:text-cyan-200"
          >
            LinkedIn Profile
          </a>
        </div>
      </header>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
        <article className="panel rounded-2xl p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">About Me</p>
          <h2 className="mt-4 text-2xl font-semibold md:text-3xl">
            Senior Software Engineer and Technical Lead
          </h2>
          <p className="mt-4 leading-7 text-slate-300">
            I build production-grade backend systems where reliability, velocity, and architecture all
            matter. With 10+ years in software engineering and 5+ years leading distributed teams, my
            focus is scalable cloud infrastructure, billing and payments, and event-driven microservices.
          </p>
          <p className="mt-4 leading-7 text-slate-300">
            My stack spans Python, Django, FastAPI, Kafka, Flink, PostgreSQL, Redis, Kubernetes, and
            Terraform. I am currently deepening AI delivery with MLOps and RAG systems while staying
            grounded in enterprise-grade engineering discipline.
          </p>
        </article>

        <aside className="panel rounded-2xl p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Core Focus</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            <li className="rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3">
              Event-driven Architecture
            </li>
            <li className="rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3">
              Cloud Billing and Payments
            </li>
            <li className="rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3">
              MLOps and LLM Integration
            </li>
            <li className="rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3">
              Platform Security and RBAC
            </li>
          </ul>
        </aside>
      </section>

      <section className="mt-6 panel rounded-2xl p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Career Journey</p>
        <div className="mt-5 space-y-4">
          {journey.map((entry) => (
            <article
              key={`${entry.company}-${entry.role}`}
              className="rounded-xl border border-[color:var(--line)] bg-[color:var(--surface-soft)] px-5 py-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold">{entry.role}</h3>
                <span className="text-sm text-slate-300">{entry.period}</span>
              </div>
              <p className="mt-1 text-sm text-cyan-200">{entry.company}</p>
              <p className="mt-2 text-slate-300">{entry.impact}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 panel rounded-2xl p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Portfolio</p>
            <h2 className="mt-2 text-2xl font-semibold">Future Work and Case Studies</h2>
          </div>
          <span className="rounded-full border border-[color:var(--line)] px-3 py-1 text-xs uppercase tracking-[0.16em] text-slate-300">
            Coming Soon
          </span>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <a
            href="#"
            className="rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-4 text-sm text-slate-200 hover:border-cyan-300 hover:text-cyan-100"
          >
            Enterprise Systems Portfolio
          </a>
          <a
            href="#"
            className="rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-4 text-sm text-slate-200 hover:border-cyan-300 hover:text-cyan-100"
          >
            MLOps and AI Implementations
          </a>
          <a
            href="#"
            className="rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-4 text-sm text-slate-200 hover:border-cyan-300 hover:text-cyan-100"
          >
            Architecture Deep Dives
          </a>
        </div>
      </section>

      <DigitalTwinChat />

      <footer className="mt-8 pb-4 text-center text-xs text-slate-400">
        Building robust platforms at the intersection of enterprise reliability and modern engineering.
      </footer>
    </main>
  );
}
