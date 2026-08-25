"use client";

import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  Code2,
  Layers3,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { SiteNav } from "@/components/site-nav";
import { fetchCourses, type ApiCourse } from "@/lib/api";
import { programs, type Program, type ProgramLevel } from "@/lib/programs";

const filters: Array<"All" | ProgramLevel> = [
  "All",
  "Beginner",
  "Intermediate",
  "Advanced",
];

const icons = { code: Code2, layers: Layers3, spark: Sparkles };

function ProgramCard({ program, index }: { program: Program; index: number }) {
  const Icon = icons[program.icon] || Code2;

  return (
    <article className={`course-card ${program.color} catalog-card`}>
      <div className="course-top">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span className="course-icon">
          <Icon size={21} />
        </span>
      </div>
      <h2>{program.title}</h2>
      <p>{program.description}</p>
      <div className="catalog-meta">
        <span>{program.level}</span>
        <span>{program.format}</span>
      </div>
      <div className="course-actions">
        <Link href={`/courses/${program.slug}`}>View Details</Link>
        <Link
          href={`/apply/course?program=${encodeURIComponent(program.title)}`}
        >
          Apply for Course <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}

export default function CoursesPage() {
  const [level, setLevel] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<Program[]>(programs);

  useEffect(() => {
    let isMounted = true;
    fetchCourses()
      .then((apiCourses) => {
        if (!isMounted || !apiCourses || apiCourses.length === 0) return;
        const mapped: Program[] = apiCourses.map((ac: ApiCourse) => {
          const fallback = programs.find((p) => p.slug === ac.slug);
          return {
            slug: ac.slug,
            title: ac.title,
            description: ac.short_description || ac.full_description,
            level: (ac.level as ProgramLevel) || fallback?.level || "Beginner",
            format: fallback?.format || "Build-along projects",
            duration: ac.duration || fallback?.duration || "8-12 weeks",
            color: fallback?.color || "lime",
            icon: fallback?.icon || "code",
            overview: ac.full_description || fallback?.overview || "",
            audience: fallback?.audience || [],
            outcomes: fallback?.outcomes || [],
            modules: fallback?.modules || [],
            projects: fallback?.projects || [],
          };
        });
        setItems(mapped);
      })
      .catch(() => {
        // Fallback to static programs if backend API is offline
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const visiblePrograms = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return items.filter((program) => {
      const matchesLevel = level === "All" || program.level === level;
      const matchesQuery =
        !normalizedQuery ||
        `${program.title} ${program.description}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesLevel && matchesQuery;
    });
  }, [items, level, query]);

  return (
    <main className="courses-page">
      <div className="announcement">
        <Sparkles size={14} /> Focused programs for what&apos;s next
      </div>
      <SiteNav active="courses" />
      <header className="catalog-hero">
        <div className="section-kicker">
          01 <span>TomVerse programs</span>
        </div>
        <h1>
          Choose your next <em>learning path.</em>
        </h1>
        <p>
          Build practical skills through focused programs, guided projects and a
          learning community made for students and young developers.
        </p>
      </header>
      <section className="catalog-section" aria-labelledby="programs-heading">
        <div className="catalog-toolbar">
          <div>
            <div className="section-kicker">
              02 <span>Featured programs</span>
            </div>
            <h2 id="programs-heading">
              Find your <em>starting point.</em>
            </h2>
          </div>
          <label className="search-field">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Search programs</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search programs"
            />
          </label>
        </div>
        <div className="filter-row" aria-label="Filter programs by skill level">
          <SlidersHorizontal size={16} aria-hidden="true" />
          {filters.map((filter) => (
            <button
              className={
                level === filter ? "filter-button active" : "filter-button"
              }
              key={filter}
              onClick={() => setLevel(filter)}
              type="button"
              aria-pressed={level === filter}
            >
              {filter}
            </button>
          ))}
        </div>
        {visiblePrograms.length > 0 ? (
          <div className="course-grid catalog-grid">
            {visiblePrograms.map((program, index) => (
              <ProgramCard key={program.slug} program={program} index={index} />
            ))}
          </div>
        ) : (
          <p className="empty-results">
            No programs match that search yet. Try a different phrase or skill
            level.
          </p>
        )}
      </section>
      <section className="catalog-note">
        <span className="quote-mark">“</span>
        <p>
          Choose a direction, make something real, and let the next step become
          clearer.
        </p>
      </section>
    </main>
  );
}
