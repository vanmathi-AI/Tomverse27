"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { SiteNav } from "@/components/site-nav";
import { fetchInternships, type ApiInternship } from "@/lib/api";

type InternshipItem = {
  slug: string;
  title: string;
  description: string;
  duration: string;
  format: string;
  highlights: string[];
};

const defaultInternships: InternshipItem[] = [
  {
    slug: "web-development-intern",
    title: "Web Development Intern",
    description:
      "Build real websites and web applications under expert mentorship.",
    duration: "1–2 months",
    format: "Virtual / Hybrid",
    highlights: [
      "Modern web stack experience (HTML5, CSS, JavaScript, React, Node.js)",
      "Real project portfolio building",
      "Code reviews and best practices",
      "Mentor-guided learning",
      "Team collaboration",
    ],
  },
  {
    slug: "ai-python-project-intern",
    title: "AI & Python Project Intern",
    description: "Work on AI and Python projects from concept to completion.",
    duration: "1–2 months",
    format: "Virtual / Hybrid",
    highlights: [
      "Real-world Python development",
      "Machine learning project experience",
      "Data processing and analysis",
      "Code reviews from senior developers",
      "Build portfolio projects",
    ],
  },
  {
    slug: "ui-ux-design-intern",
    title: "UI/UX & Visual Design Intern",
    description:
      "Design real digital products and interfaces with industry mentorship.",
    duration: "1–2 months",
    format: "Virtual / Hybrid",
    highlights: [
      "Figma and design tool expertise",
      "Real product design experience",
      "User research and testing",
      "Design system creation",
      "Portfolio building",
    ],
  },
];

export default function InternshipsPage() {
  const [internships, setInternships] =
    useState<InternshipItem[]>(defaultInternships);

  useEffect(() => {
    let isMounted = true;
    fetchInternships()
      .then((apiData) => {
        if (!isMounted || !apiData || apiData.length === 0) return;
        const mapped: InternshipItem[] = apiData.map((item: ApiInternship) => {
          const fallback = defaultInternships.find((d) => d.slug === item.slug);
          return {
            slug: item.slug,
            title: item.title,
            description: item.description,
            duration: item.duration || fallback?.duration || "1–2 months",
            format: item.mode || fallback?.format || "Virtual / Hybrid",
            highlights: item.highlights || fallback?.highlights || [],
          };
        });
        setInternships(mapped);
      })
      .catch(() => {
        // Fallback to default static internships if offline
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="internships-page">
      <SiteNav active="internships" />

      <section className="hero" style={{ marginBottom: "2rem" }}>
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> Internship Programs
          </p>
          <h1>
            Real experience. Real <em>mentorship.</em>
          </h1>
          <p className="hero-subtitle">
            Get hands-on experience on real projects with mentorship from
            industry professionals. Build your portfolio and kickstart your
            career with verified internship documentation and letters of
            recommendation.
          </p>
          <div className="hero-actions">
            <Link className="button button-lime" href="#internships">
              Explore internships <ArrowRight size={17} />
            </Link>
            <a className="play-link" href="#highlights">
              <span className="play-icon">
                <Check size={14} fill="currentColor" />
              </span>
              What you get
            </a>
          </div>
        </div>
      </section>

      <section className="courses-section" id="internships">
        <div className="section course-heading">
          <h2>
            Choose your path.
            <br />
            <em>Start building.</em>
          </h2>
          <p>
            1–2 month internships designed to give you real project experience,
            mentorship and career growth.
          </p>
        </div>
        <div className="course-grid">
          {internships.map((internship) => (
            <article className="course-card blue" key={internship.slug}>
              <div className="course-top">
                <span style={{ fontSize: "0.85rem" }}>Internship</span>
              </div>
              <h3>
                {internship.title.split(" / ").map((part) => (
                  <span key={part}>{part}</span>
                ))}
              </h3>
              <p>{internship.description}</p>
              <div className="course-meta">
                <span>{internship.duration}</span>
                <ArrowUpRight size={17} />
              </div>
              <div className="course-actions">
                <a href="#highlights">Learn More</a>
                <Link
                  href={`/apply/internship?program=${encodeURIComponent(internship.title)}`}
                >
                  Apply for Internship <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="highlights" style={{ padding: "3rem 1.5rem" }}>
        <div
          className="section"
          style={{ maxWidth: "1000px", margin: "0 auto" }}
        >
          <h2 style={{ marginBottom: "2rem" }}>
            What you get in <em>every internship</em>
          </h2>
          <ul
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "2rem",
              listStyle: "none",
              padding: 0,
            }}
          >
            <li style={{ display: "flex", gap: "1rem" }}>
              <Check size={24} style={{ flexShrink: 0, marginTop: "0.2rem" }} />
              <div>
                <h3 style={{ fontSize: "1rem", marginBottom: "0.3rem" }}>
                  Real-time Project Experience
                </h3>
                <p style={{ fontSize: "0.9rem", color: "#666" }}>
                  Work on actual projects with real impact and deliverables.
                </p>
              </div>
            </li>
            <li style={{ display: "flex", gap: "1rem" }}>
              <Check size={24} style={{ flexShrink: 0, marginTop: "0.2rem" }} />
              <div>
                <h3 style={{ fontSize: "1rem", marginBottom: "0.3rem" }}>
                  Mentorship & Code Reviews
                </h3>
                <p style={{ fontSize: "0.9rem", color: "#666" }}>
                  Get guidance from experienced professionals and feedback on
                  your work.
                </p>
              </div>
            </li>
            <li style={{ display: "flex", gap: "1rem" }}>
              <Check size={24} style={{ flexShrink: 0, marginTop: "0.2rem" }} />
              <div>
                <h3 style={{ fontSize: "1rem", marginBottom: "0.3rem" }}>
                  Virtual / Hybrid Setup
                </h3>
                <p style={{ fontSize: "0.9rem", color: "#666" }}>
                  Flexible schedule that works with your lifestyle and
                  commitments.
                </p>
              </div>
            </li>
            <li style={{ display: "flex", gap: "1rem" }}>
              <Check size={24} style={{ flexShrink: 0, marginTop: "0.2rem" }} />
              <div>
                <h3 style={{ fontSize: "1rem", marginBottom: "0.3rem" }}>
                  Verified Documentation
                </h3>
                <p style={{ fontSize: "0.9rem", color: "#666" }}>
                  Official internship certificate recognized by employers.
                </p>
              </div>
            </li>
            <li style={{ display: "flex", gap: "1rem" }}>
              <Check size={24} style={{ flexShrink: 0, marginTop: "0.2rem" }} />
              <div>
                <h3 style={{ fontSize: "1rem", marginBottom: "0.3rem" }}>
                  Letter of Recommendation
                </h3>
                <p style={{ fontSize: "0.9rem", color: "#666" }}>
                  Strong LOR from mentors for top performers to boost
                  applications.
                </p>
              </div>
            </li>
            <li style={{ display: "flex", gap: "1rem" }}>
              <Check size={24} style={{ flexShrink: 0, marginTop: "0.2rem" }} />
              <div>
                <h3 style={{ fontSize: "1rem", marginBottom: "0.3rem" }}>
                  Career Mentorship
                </h3>
                <p style={{ fontSize: "0.9rem", color: "#666" }}>
                  Guidance on career growth, job readiness and next steps.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section style={{ padding: "3rem 1.5rem", backgroundColor: "#f5f5f5" }}>
        <div
          className="section"
          style={{ maxWidth: "1000px", margin: "0 auto", textAlign: "center" }}
        >
          <h2 style={{ marginBottom: "1rem" }}>
            Ready to <em>start your internship?</em>
          </h2>
          <p
            style={{ fontSize: "1.1rem", marginBottom: "2rem", color: "#666" }}
          >
            Applications are reviewed on a rolling basis. Apply now to secure
            your spot.
          </p>
          <Link className="button button-dark" href="/contact?type=internship">
            Apply for Internship <ArrowUpRight size={17} />
          </Link>
          <div style={{ marginTop: "2rem" }}>
            <Link className="back-link" href="/courses">
              <ArrowLeft size={16} /> Explore Courses
            </Link>
          </div>
        </div>
      </section>

      <footer
        style={{
          padding: "2rem 1.5rem",
          textAlign: "center",
          borderTop: "1px solid #eee",
        }}
      >
        <p
          style={{ fontSize: "0.9rem", color: "#666", marginBottom: "0.5rem" }}
        >
          © 2025 TomVerse | Govt. of India Registered MSME (UDYAM-TN-12-0197222)
        </p>
        <p style={{ fontSize: "0.85rem", color: "#999" }}>
          Made for curious minds
        </p>
      </footer>
    </main>
  );
}
