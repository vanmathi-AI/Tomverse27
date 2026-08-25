"use client";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Code2,
  Compass,
  Layers3,
  Menu,
  Play,
  Sparkles,
  Target,
  Users,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const courses = [
  [
    "01",
    "Full-Stack Web\nDevelopment",
    "Modern web development covering HTML5, Tailwind CSS, JavaScript, React.js, Node.js, Express, MongoDB, REST APIs, Git/GitHub and cloud deployment.",
    "12 weeks",
    "lime",
    "full-stack-web-development",
    "Full-Stack Web Development",
  ],
  [
    "02",
    "AI & Python\nDevelopment",
    "Python programming, data processing, machine learning fundamentals, Streamlit application development and AI/API integration.",
    "10 weeks",
    "coral",
    "ai-python-development",
    "AI & Python Development",
  ],
  [
    "03",
    "UI/UX Design &\nDigital Product",
    "Figma, UI design systems, wireframing, user flows, mobile/web UI patterns and interactive prototypes.",
    "8 weeks",
    "blue",
    "ui-ux-design",
    "UI/UX Design & Digital Product Prototyping",
  ],
] as const;

const benefits = [
  [
    "01",
    "Learn by doing",
    "Every lesson moves toward something you can make, share and be proud of.",
  ],
  [
    "02",
    "Find your people",
    "Meet curious minds, ask better questions and build alongside your peers.",
  ],
  [
    "03",
    "Grow with direction",
    "Get practical feedback and a clearer next step whenever you feel stuck.",
  ],
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main>
      <div className="announcement">
        <Sparkles size={14} /> New cohorts are opening soon{" "}
        <a href="#courses">
          Explore programs <ArrowRight size={14} />
        </a>
      </div>
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="brand" href="#top">
          <img className="brand-logo" src="/tomverse-logo.png" alt="TomVerse" />
        </a>
        <div className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
          <a href="#top" onClick={() => setMobileMenuOpen(false)}>
            Home
          </a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>
            Services
          </a>
          <a href="#courses" onClick={() => setMobileMenuOpen(false)}>
            Courses &amp; Training
          </a>
          <a href="#internships" onClick={() => setMobileMenuOpen(false)}>
            Internships
          </a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>
            About
          </a>
          <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
            Contact
          </Link>
        </div>
        <div className="nav-actions">
          <Link className="login-link" href="/login">
            Log in
          </Link>
          <Link className="button button-dark" href="/courses">
            Get started <ArrowUpRight size={16} />
          </Link>
        </div>
        <button
          className="menu-button"
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> The learning space for what&apos;s
            next
          </p>
          <h1>
            Make your <em>next</em> move a good one.
          </h1>
          <p className="hero-subtitle">
            TomVerse gives students and young developers the practical skills,
            confidence and community to turn curiosity into momentum.
          </p>
          <div className="hero-actions">
            <Link className="button button-lime" href="/courses">
              Find your course <ArrowRight size={17} />
            </Link>
            <a className="play-link" href="#how-it-works">
              <span className="play-icon">
                <Play size={14} fill="currentColor" />
              </span>
              See how it works
            </a>
          </div>
          <div className="hero-note">
            <div className="avatar-stack">
              <span>J</span>
              <span>M</span>
              <span>A</span>
              <span>+</span>
            </div>
            <p>
              <strong>Join 2,000+ learners</strong>
              <br />
              already building their future
            </p>
          </div>
        </div>
        <div
          className="hero-art"
          aria-label="Abstract illustration of a learning journey"
        >
          <div className="art-grid" />
          <div className="art-label label-top">01 / START HERE</div>
          <div className="art-label label-bottom">
            KEEP GOING <ArrowUpRight size={14} />
          </div>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-dot" />
          <div className="floating-card card-code">
            <Code2 size={19} />
            <span>
              build
              <br />
              <strong>something real</strong>
            </span>
          </div>
          <div className="floating-card card-target">
            <Target size={18} />
            <span>
              your next
              <br />
              <strong>big idea</strong>
            </span>
          </div>
          <div className="center-piece">
            <span>TV</span>
            <small>learn / make / grow</small>
          </div>
        </div>
      </section>
      <section className="proof-bar" aria-label="TomVerse stats">
        <div>
          <strong>2k+</strong>
          <span>curious learners</span>
        </div>
        <div>
          <strong>24</strong>
          <span>hands-on projects</span>
        </div>
        <div>
          <strong>4.9/5</strong>
          <span>learner rating</span>
        </div>
        <div className="proof-statement">
          <span className="quote-mark">“</span>
          <p>
            Learning that meets
            <br />
            <em>you</em> where you are.
          </p>
        </div>
      </section>
      <section className="section intro-section" id="about">
        <div className="section-kicker">
          01 <span>Why TomVerse</span>
        </div>
        <div>
          <h2>
            Not just another
            <br />
            <em>course platform.</em>
          </h2>
          <p className="intro-text">
            The internet is full of information. TomVerse is built for
            transformation. We help you focus on the right things, make real
            progress and enjoy the process.
          </p>
          <a className="text-link" href="#how-it-works">
            More about our approach <ArrowRight size={16} />
          </a>
        </div>
      </section>
      <section className="benefits section" id="services">
        <div className="benefit-heading">
          <div className="section-kicker">
            02 <span>The TomVerse way</span>
          </div>
          <h2>
            Small steps.
            <br />
            <em>Big shifts.</em>
          </h2>
        </div>
        <div className="benefit-list">
          {benefits.map(([number, title, text]) => (
            <article className="benefit-item" key={number}>
              <span className="item-number">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <ArrowUpRight className="item-arrow" size={20} />
            </article>
          ))}
        </div>
      </section>
      <section className="courses-section" id="courses">
        <div className="section course-heading">
          <div>
            <div className="section-kicker">
              03 <span>Featured programs</span>
            </div>
            <h2>
              Pick a path.
              <br />
              <em>Start moving.</em>
            </h2>
          </div>
          <p>
            Thoughtfully designed programs for the skills that matter now and
            the opportunities ahead.
          </p>
        </div>
        <div className="course-grid">
          {courses.map(
            ([number, title, description, level, color, slug, fullTitle]) => (
              <article className={`course-card ${color}`} key={number}>
                <div className="course-top">
                  <span>{number}</span>
                  <span className="course-icon">
                    {color === "lime" ? (
                      <Code2 size={21} />
                    ) : color === "coral" ? (
                      <Zap size={21} />
                    ) : (
                      <Layers3 size={21} />
                    )}
                  </span>
                </div>
                <h3>
                  {title.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h3>
                <p>{description}</p>
                <div className="course-meta">
                  <span>{level}</span>
                  <ArrowUpRight size={17} />
                </div>
                <div className="course-actions">
                  <Link href={`/courses/${slug}`}>View Details</Link>
                  <Link
                    href={`/apply/course?program=${encodeURIComponent(fullTitle)}`}
                  >
                    Apply for Course <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ),
          )}
        </div>
      </section>
      <section className="courses-section" id="internships">
        <div className="section course-heading">
          <div>
            <div className="section-kicker">
              04 <span>Gain real experience</span>
            </div>
            <h2>
              Internship programs.
              <br />
              <em>Learn and grow.</em>
            </h2>
          </div>
          <p>
            Apply your skills in real-time projects with mentorship and industry
            guidance.
          </p>
        </div>
        <div className="course-grid">
          <article className="course-card lime">
            <div className="course-top">
              <span>01</span>
              <span className="course-icon">
                <Code2 size={21} />
              </span>
            </div>
            <h3>
              <span>Web Development</span>
              <span>Intern</span>
            </h3>
            <p>
              Build real websites and web applications under expert mentorship.
              Gain hands-on experience with modern tech stacks.
            </p>
            <div className="course-meta">
              <span>1–2 months</span>
              <ArrowUpRight size={17} />
            </div>
            <div className="course-actions">
              <Link href="/internships#highlights">Program Details</Link>
              <Link
                href={`/apply/internship?program=${encodeURIComponent("Web Development Intern")}`}
              >
                Apply for Internship <ArrowRight size={14} />
              </Link>
            </div>
          </article>
          <article className="course-card coral">
            <div className="course-top">
              <span>02</span>
              <span className="course-icon">
                <Zap size={21} />
              </span>
            </div>
            <h3>
              <span>AI & Python</span>
              <span>Project Intern</span>
            </h3>
            <p>
              Work on AI and Python projects from concept to completion. Get
              code reviews and learn from experienced developers.
            </p>
            <div className="course-meta">
              <span>1–2 months</span>
              <ArrowUpRight size={17} />
            </div>
            <div className="course-actions">
              <Link href="/internships#highlights">Program Details</Link>
              <Link
                href={`/apply/internship?program=${encodeURIComponent("AI & Python Project Intern")}`}
              >
                Apply for Internship <ArrowRight size={14} />
              </Link>
            </div>
          </article>
          <article className="course-card blue">
            <div className="course-top">
              <span>03</span>
              <span className="course-icon">
                <Layers3 size={21} />
              </span>
            </div>
            <h3>
              <span>UI/UX & Visual</span>
              <span>Design Intern</span>
            </h3>
            <p>
              Design real digital products and interfaces. Collaborate with
              teams and build a professional portfolio.
            </p>
            <div className="course-meta">
              <span>1–2 months</span>
              <ArrowUpRight size={17} />
            </div>
            <div className="course-actions">
              <Link href="/internships#highlights">Program Details</Link>
              <Link
                href={`/apply/internship?program=${encodeURIComponent("UI/UX & Visual Design Intern")}`}
              >
                Apply for Internship <ArrowRight size={14} />
              </Link>
            </div>
          </article>
        </div>
        <div className="internship-benefits">
          <h3>What you get in every internship:</h3>
          <ul>
            <li
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <Check size={18} /> Real-time project experience
            </li>
            <li
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <Check size={18} /> Mentorship & code reviews
            </li>
            <li
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <Check size={18} /> Virtual / Hybrid
            </li>
            <li
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <Check size={18} /> Verified documentation
            </li>
            <li
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <Check size={18} /> Letter of Recommendation
            </li>
            <li
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <Check size={18} /> Career mentorship
            </li>
          </ul>
        </div>
      </section>
      <section className="section feature-band" id="training">
        <div className="feature-visual">
          <div className="visual-rings" />
          <div className="visual-chip">
            <BookOpen size={16} /> <span>Keep learning</span>
          </div>
          <div className="visual-note">
            <span>“</span>
            <strong>
              Progress is a<br />
              practice.
            </strong>
          </div>
        </div>
        <div className="feature-copy">
          <div className="section-kicker">
            05 <span>Made for your momentum</span>
          </div>
          <h2>
            Because your
            <br />
            <em>potential is practical.</em>
          </h2>
          <p>
            Whether you&apos;re taking your first steps or sharpening your edge,
            your learning should fit your life and move at your pace.
          </p>
          <ul>
            <li>
              <Check size={16} /> Clear, focused curriculum
            </li>
            <li>
              <Check size={16} /> Projects over passive watching
            </li>
            <li>
              <Check size={16} /> Guidance when you need it
            </li>
          </ul>
          <Link className="text-link" href="/courses">
            Start your journey <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="steps-section" id="how-it-works">
        <div className="section steps-heading">
          <div className="section-kicker">
            06 <span>How it works</span>
          </div>
          <h2>
            Your next chapter
            <br />
            <em>starts here.</em>
          </h2>
        </div>
        <div className="steps-grid">
          <div>
            <span>01</span>
            <Compass size={25} />
            <h3>Choose your direction</h3>
            <p>
              Find the program that matches your interests and where you want to
              go.
            </p>
          </div>
          <div>
            <span>02</span>
            <Zap size={25} />
            <h3>Make real progress</h3>
            <p>
              Learn the essentials, put them into practice and build as you go.
            </p>
          </div>
          <div>
            <span>03</span>
            <Users size={25} />
            <h3>Keep growing</h3>
            <p>
              Leave with new skills, a stronger portfolio and people in your
              corner.
            </p>
          </div>
        </div>
      </section>
      <section className="testimonial-section">
        <div className="quote-large">“</div>
        <blockquote>
          TomVerse made learning feel less like studying and more like finally{" "}
          <em>starting.</em>
        </blockquote>
        <div className="person">
          <span className="person-avatar">N</span>
          <span>
            <strong>Nadia Okafor</strong>
            <small>Front-end learner, Lagos</small>
          </span>
        </div>
      </section>
      <section className="section faq-section">
        <div className="section-kicker">
          06 <span>Questions, answered</span>
        </div>
        <div className="faq-layout">
          <h2>
            Good to
            <br />
            <em>know.</em>
          </h2>
          <div className="faq-list">
            <details open>
              <summary>
                Who is TomVerse for? <ChevronDown size={19} />
              </summary>
              <p>
                TomVerse is for students, early-career developers and curious
                builders who want practical skills without the noise.
              </p>
            </details>
            <details>
              <summary>
                Do I need experience to start? <ChevronDown size={19} />
              </summary>
              <p>
                No. Our beginner-friendly paths start with the fundamentals and
                give you room to grow from there.
              </p>
            </details>
            <details>
              <summary>
                How do I apply for a program? <ChevronDown size={19} />
              </summary>
              <p>
                Choose a course above, share a few details through our contact
                form and our team will help you find the right next step.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="final-cta" id="contact">
        <div>
          <div className="section-kicker">Ready when you are</div>
          <h2>
            Build what&apos;s
            <br />
            <em>next.</em>
          </h2>
        </div>
        <div>
          <p>One good decision can change your direction. Make it count.</p>
          <Link className="button button-lime" href="/contact">
            Talk to TomVerse <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <footer>
        <div className="footer-brand">
          <a className="brand" href="#top">
            <img
              className="brand-logo"
              src="/tomverse-logo.png"
              alt="TomVerse"
            />
          </a>
          <p>
            Practical learning for
            <br />
            the next generation.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <strong>Explore</strong>
            <Link href="/courses">Courses &amp; Training</Link>
            <Link href="/#about">About us</Link>
            <Link href="/#how-it-works">How it works</Link>
          </div>
          <div>
            <strong>Connect</strong>
            <Link href="/contact">Contact</Link>
            <a href="tel:+918825878736">+91 8825878736</a>
            <a href="mailto:tomtechuniverse@gmail.com">
              tomtechuniverse@gmail.com
            </a>
            <a
              href="https://instagram.com/tomverse_offcl"
              target="_blank"
              rel="noreferrer"
            >
              @tomverse_offcl
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © 2025 TomVerse | Govt. of India Registered MSME
            (UDYAM-TN-12-0197222)
          </span>
          <span>Made for curious minds</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
