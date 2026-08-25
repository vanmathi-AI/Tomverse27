"use client";

import {
  adminLogin,
  createAdminCourse,
  createAdminInternship,
  fetchAdminApplications,
  fetchAdminCourses,
  fetchAdminInquiries,
  fetchAdminInternshipApplications,
  fetchAdminInternships,
  fetchAdminStats,
  fetchAdminUser,
  updateAdminApplication,
  updateAdminCourse,
  updateAdminInquiry,
  updateAdminInternship,
  updateAdminInternshipApplication,
  type AdminApplication,
  type AdminInquiry,
  type ApiCourse,
  type ApiInternship,
  type DashboardStats,
} from "@/lib/api";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Inbox,
  LayoutDashboard,
  LogOut,
  Plus,
  Search,
  Users,
  type LucideIcon,
} from "lucide-react";
import { FormEvent, useState } from "react";
type Tab =
  | "overview"
  | "courses"
  | "internships"
  | "applications"
  | "inquiries";
const statuses = ["NEW", "IN_PROGRESS", "SHORTLISTED", "REJECTED", "ACCEPTED"];

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [login, setLogin] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("overview");
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [courses, setCourses] = useState<ApiCourse[]>([]);
  const [internships, setInternships] = useState<ApiInternship[]>([]);
  const [applications, setApplications] = useState<AdminApplication[]>([]);
  const [internshipApplications, setInternshipApplications] = useState<
    AdminApplication[]
  >([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [query, setQuery] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  async function loadDashboard(accessToken: string) {
    try {
      const [
        currentUser,
        dashboard,
        loadedCourses,
        loadedInternships,
        loadedApplications,
        loadedInternshipApplications,
        loadedInquiries,
      ] = await Promise.all([
        fetchAdminUser(accessToken),
        fetchAdminStats(accessToken),
        fetchAdminCourses(accessToken),
        fetchAdminInternships(accessToken),
        fetchAdminApplications(accessToken),
        fetchAdminInternshipApplications(accessToken),
        fetchAdminInquiries(accessToken),
      ]);
      setUser(currentUser);
      setStats(dashboard);
      setCourses(loadedCourses);
      setInternships(loadedInternships);
      setApplications(loadedApplications);
      setInternshipApplications(loadedInternshipApplications);
      setInquiries(loadedInquiries);
      setToken(accessToken);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load dashboard");
    }
  }

  async function handleLogin(event: FormEvent) {
    event.preventDefault();
    setError("");
    try {
      const response = await adminLogin(login.email, login.password);
      await loadDashboard(response.access_token);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Invalid email or password",
      );
    }
  }

  function logout() {
    localStorage.removeItem("tomverse_access_token");
    setToken(null);
    setUser(null);
  }

  if (!token || !user)
    return (
      <main className="admin-login">
        <div className="admin-login-panel">
          <span className="brand-mark">T</span>
          <p className="admin-kicker">TomVerse operations</p>
          <h1>Welcome back.</h1>
          <p className="admin-muted">
            Sign in to manage programs, applications, and inquiries.
          </p>
          <form onSubmit={handleLogin} className="admin-form">
            <label>
              Email
              <input
                required
                type="email"
                value={login.email}
                onChange={(e) => setLogin({ ...login, email: e.target.value })}
              />
            </label>
            <label>
              Password
              <input
                required
                type="password"
                value={login.password}
                onChange={(e) =>
                  setLogin({ ...login, password: e.target.value })
                }
              />
            </label>
            {error && <p className="admin-error">{error}</p>}
            <button className="admin-primary" type="submit">
              Sign in <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </main>
    );

  const nav: Array<[Tab, string, LucideIcon]> = [
    ["overview", "Overview", LayoutDashboard],
    ["courses", "Courses", BookOpen],
    ["internships", "Internships", BriefcaseBusiness],
    ["applications", "Applications", Users],
    ["inquiries", "Inquiries", Inbox],
  ];
  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="brand-mark">T</span>
          <strong>
            tom<span>verse</span>
          </strong>
        </div>
        <p className="admin-kicker">Admin workspace</p>
        <nav>
          {nav.map(([key, label, Icon]) => (
            <button
              className={tab === key ? "admin-nav-active" : ""}
              key={key}
              onClick={() => {
                setTab(key);
                setQuery("");
                setShowCreate(false);
              }}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </nav>
        <button className="admin-logout" onClick={logout}>
          <LogOut size={16} /> Sign out
        </button>
      </aside>
      <section className="admin-content">
        <header className="admin-header">
          <div>
            <p className="admin-kicker">{user.role.replace("_", " ")}</p>
            <h1>{nav.find(([key]) => key === tab)?.[1]}</h1>
          </div>
          <span className="admin-user">{user.name}</span>
        </header>
        {tab === "overview" && stats && <Overview stats={stats} />}
        {tab === "courses" && (
          <ResourceList
            kind="courses"
            items={courses}
            token={token}
            showCreate={showCreate}
            setShowCreate={setShowCreate}
            onRefresh={() => void loadDashboard(token)}
          />
        )}
        {tab === "internships" && (
          <ResourceList
            kind="internships"
            items={internships}
            token={token}
            showCreate={showCreate}
            setShowCreate={setShowCreate}
            onRefresh={() => void loadDashboard(token)}
          />
        )}
        {tab === "applications" && (
          <Applications
            items={[...applications, ...internshipApplications]}
            token={token}
            query={query}
            setQuery={setQuery}
            onRefresh={() => void loadDashboard(token)}
          />
        )}
        {tab === "inquiries" && (
          <Inquiries
            items={inquiries}
            token={token}
            query={query}
            setQuery={setQuery}
            onRefresh={() => void loadDashboard(token)}
          />
        )}
      </section>
    </main>
  );
}

function Overview({ stats }: { stats: DashboardStats }) {
  const cards: Array<[string, number, LucideIcon]> = [
    ["Total courses", stats.total_courses, BookOpen],
    ["Active internships", stats.active_internships, BriefcaseBusiness],
    ["Course applications", stats.total_course_applications, Users],
    ["Internship applications", stats.total_internship_applications, Users],
    ["Inquiries", stats.total_inquiries, Inbox],
  ];
  return (
    <div className="admin-stack">
      <div className="admin-stat-grid">
        {cards.map(([label, value, Icon]) => (
          <div className="admin-stat" key={String(label)}>
            <Icon size={18} />
            <p>{label}</p>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <div className="admin-columns">
        <Panel title="Recent applications">
          {stats.recent_applications.map((item) => (
            <div className="admin-row" key={item.id}>
              <span>
                <strong>{item.name}</strong>
                <small>{item.program}</small>
              </span>
              <Status value={item.status} />
            </div>
          ))}
        </Panel>
        <Panel title="Recent inquiries">
          {stats.recent_inquiries.map((item) => (
            <div className="admin-row" key={item.id}>
              <span>
                <strong>{item.name}</strong>
                <small>{item.subject}</small>
              </span>
              <Status value={item.status} />
            </div>
          ))}
        </Panel>
      </div>
    </div>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="admin-panel">
      <div className="admin-panel-title">
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}
function Status({ value }: { value: string }) {
  return <span className="admin-status">{value.replaceAll("_", " ")}</span>;
}

function ResourceList({
  kind,
  items,
  token,
  showCreate,
  setShowCreate,
  onRefresh,
}: {
  kind: "courses" | "internships";
  items: Array<ApiCourse | ApiInternship>;
  token: string;
  showCreate: boolean;
  setShowCreate: (value: boolean) => void;
  onRefresh: () => void;
}) {
  return (
    <div className="admin-stack">
      <div className="admin-toolbar">
        <p>{items.length} records</p>
        <button
          className="admin-primary admin-small"
          onClick={() => setShowCreate(!showCreate)}
        >
          <Plus size={15} /> New {kind === "courses" ? "course" : "internship"}
        </button>
      </div>
      {showCreate && (
        <CreateResource
          kind={kind}
          token={token}
          onDone={() => {
            setShowCreate(false);
            onRefresh();
          }}
        />
      )}
      {items.map((item) => (
        <div className="admin-panel admin-resource" key={item.id}>
          <div>
            <h2>{item.title}</h2>
            <p>
              {"short_description" in item
                ? item.short_description
                : item.description}
            </p>
          </div>
          <div className="admin-resource-actions">
            <Status value={item.status} />
            <button
              onClick={async () => {
                const update =
                  kind === "courses"
                    ? updateAdminCourse
                    : updateAdminInternship;
                await update(token, item.id, {
                  status: item.status === "published" ? "draft" : "published",
                });
                onRefresh();
              }}
            >
              {item.status === "published" ? "Deactivate" : "Activate"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function CreateResource({
  kind,
  token,
  onDone,
}: {
  kind: "courses" | "internships";
  token: string;
  onDone: () => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  return (
    <form
      className="admin-create"
      onSubmit={async (event) => {
        event.preventDefault();
        if (kind === "courses")
          await createAdminCourse(token, {
            title,
            short_description: description,
            full_description: description,
            category: "Development",
            skills: [],
            duration: "",
            level: "Beginner",
            thumbnail_url: undefined,
          });
        else
          await createAdminInternship(token, {
            title,
            description,
            duration: "1-2 months",
            mode: "Virtual / Hybrid",
            highlights: [],
          });
        onDone();
      }}
    >
      <input
        required
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        required
        placeholder="Short description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button className="admin-primary" type="submit">
        Create
      </button>
    </form>
  );
}

function Applications({
  items,
  token,
  query,
  setQuery,
  onRefresh,
}: {
  items: AdminApplication[];
  token: string;
  query: string;
  setQuery: (value: string) => void;
  onRefresh: () => void;
}) {
  const filtered = items.filter((item) =>
    `${item.full_name} ${item.email} ${item.program ?? item.internship_title ?? ""}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <Panel title="Applications">
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search applicants"
      />
      {filtered.map((item) => (
        <div className="admin-row admin-detail-row" key={item.id}>
          <span>
            <strong>{item.full_name}</strong>
            <small>
              {item.email} · {item.program ?? item.internship_title}
            </small>
          </span>
          <select
            value={item.status}
            onChange={async (e) => {
              if (item.internship_title)
                await updateAdminInternshipApplication(
                  token,
                  item.id,
                  e.target.value,
                );
              else await updateAdminApplication(token, item.id, e.target.value);
              onRefresh();
            }}
          >
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>
      ))}
    </Panel>
  );
}
function Inquiries({
  items,
  token,
  query,
  setQuery,
  onRefresh,
}: {
  items: AdminInquiry[];
  token: string;
  query: string;
  setQuery: (value: string) => void;
  onRefresh: () => void;
}) {
  const filtered = items.filter((item) =>
    `${item.name} ${item.email} ${item.subject}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <Panel title="Contact inquiries">
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search inquiries"
      />
      {filtered.map((item) => (
        <div className="admin-row admin-detail-row" key={item.id}>
          <span>
            <strong>{item.subject}</strong>
            <small>
              {item.name} · {item.email}
            </small>
          </span>
          <select
            value={item.status}
            onChange={async (e) => {
              await updateAdminInquiry(token, item.id, e.target.value);
              onRefresh();
            }}
          >
            <option>new</option>
            <option>in_progress</option>
            <option>resolved</option>
          </select>
        </div>
      ))}
    </Panel>
  );
}
function SearchBar({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="admin-search">
      <Search size={16} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}
