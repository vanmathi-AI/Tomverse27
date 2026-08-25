import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Layers3,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteNav } from "@/components/site-nav";
import { getProgram, programs } from "@/lib/programs";

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export default async function ProgramDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();
  const Icon =
    program.icon === "code"
      ? Code2
      : program.icon === "layers"
        ? Layers3
        : Sparkles;

  return (
    <main className="detail-page">
      <SiteNav active="courses" />
      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">→</span>
        <Link href="/courses">Courses</Link>
        <span aria-hidden="true">→</span>
        <span aria-current="page">{program.title}</span>
      </nav>
      <section className={`detail-hero ${program.color}`}>
        <Link className="back-link" href="/courses">
          <ArrowLeft size={16} /> All programs
        </Link>
        <div className="detail-icon">
          <Icon size={28} />
        </div>
        <div className="section-kicker">
          TomVerse learning path <span>{program.level}</span>
        </div>
        <h1>{program.title}</h1>
        <p>{program.description}</p>
        <div className="detail-facts">
          <span>
            <strong>Level</strong>
            {program.level}
          </span>
          <span>
            <strong>Format</strong>
            {program.format}
          </span>
          <span>
            <strong>Duration</strong>
            {program.duration}
          </span>
        </div>
        <div className="detail-actions">
          <Link
            className="button button-dark"
            href={`/apply/course?program=${encodeURIComponent(program.title)}`}
          >
            Apply for Course <ArrowUpRight size={16} />
          </Link>
          <span>{program.format}</span>
        </div>
      </section>
      <section className="detail-content detail-overview">
        <div>
          <div className="section-kicker">
            01 <span>About this program</span>
          </div>
          <h2>
            Learn through <em>making.</em>
          </h2>
        </div>
        <p>{program.overview}</p>
      </section>
      <section className="detail-content detail-learning">
        <div className="section-kicker">
          02 <span>What you&apos;ll learn</span>
        </div>
        <h2>
          Skills that move <em>with you.</em>
        </h2>
        <ul>
          {program.outcomes.map((outcome) => (
            <li key={outcome}>
              <Check size={17} /> {outcome}
            </li>
          ))}
        </ul>
      </section>
      <section className="detail-content curriculum-section">
        <div className="section-kicker">
          03 <span>Curriculum</span>
        </div>
        <div className="curriculum-layout">
          <h2>
            A clear path, <em>one module at a time.</em>
          </h2>
          <div className="module-list">
            {program.modules.map((module, index) => (
              <details key={module.title} open={index === 0}>
                <summary>
                  <span>Module {index + 1}</span>
                  {module.title}
                  <ArrowUpRight size={17} />
                </summary>
                <p>{module.description}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="detail-content detail-projects">
        <div className="section-kicker">
          04 <span>Projects / practical work</span>
        </div>
        <div className="projects-layout">
          <h2>
            Make work you can <em>talk about.</em>
          </h2>
          <div className="project-list">
            {program.projects.map((project, index) => (
              <article key={project}>
                <span>0{index + 1}</span>
                <p>{project}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={`detail-audience ${program.color}`}>
        <div className="section-kicker">
          05 <span>Who this program is for</span>
        </div>
        <h2>
          For people ready to <em>keep moving.</em>
        </h2>
        <div className="audience-list">
          {program.audience.map((audience) => (
            <span key={audience}>
              <Check size={17} /> {audience}
            </span>
          ))}
        </div>
      </section>
      <section className="detail-cta">
        <div className="section-kicker">Ready when you are</div>
        <h2>
          Ready to start <em>learning?</em>
        </h2>
        <p>
          Bring your questions and your curiosity. We&apos;ll help you find the
          right next step.
        </p>
        <Link
          className="button button-lime"
          href={`/apply/course?program=${encodeURIComponent(program.title)}`}
        >
          Apply for Course <ArrowUpRight size={16} />
        </Link>
        <Link className="back-link" href="/courses">
          <ArrowLeft size={16} /> Back to Courses
        </Link>
      </section>
    </main>
  );
}
