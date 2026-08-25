"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { registerUser } from "@/lib/api";

export default function RegisterPage() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (values.password !== values.confirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await registerUser({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password,
        confirm_password: values.confirm,
      });
      localStorage.setItem("tomverse_access_token", response.access_token);
      setDone(true);
    } catch (registerError) {
      setError(
        registerError instanceof Error
          ? registerError.message
          : "Registration failed.",
      );
    } finally {
      setLoading(false);
    }
  }
  if (done)
    return (
      <main className="auth-page">
        <SiteNav />
        <section className="auth-panel">
          <div className="success-icon">
            <ArrowRight size={22} />
          </div>
          <h1>
            Account <em>created.</em>
          </h1>
          <p>Your TomVerse account is ready.</p>
          <Link className="button button-dark" href="/courses">
            Explore Courses &amp; Training <ArrowRight size={16} />
          </Link>
        </section>
      </main>
    );
  return (
    <main className="auth-page">
      <SiteNav />
      <section className="auth-panel">
        <div className="section-kicker">
          TomVerse <span>Create an account</span>
        </div>
        <h1>
          Start <em>here.</em>
        </h1>
        <form className="application-form" onSubmit={submit}>
          <label className="form-field">
            <span>Name *</span>
            <input
              value={values.name}
              onChange={(event) =>
                setValues({ ...values, name: event.target.value })
              }
              required
            />
          </label>
          <label className="form-field">
            <span>Email *</span>
            <input
              type="email"
              value={values.email}
              onChange={(event) =>
                setValues({ ...values, email: event.target.value })
              }
              required
            />
          </label>
          <label className="form-field">
            <span>Password *</span>
            <input
              type="password"
              minLength={8}
              value={values.password}
              onChange={(event) =>
                setValues({ ...values, password: event.target.value })
              }
              required
            />
          </label>
          <label className="form-field">
            <span>Confirm Password *</span>
            <input
              type="password"
              minLength={8}
              value={values.confirm}
              onChange={(event) =>
                setValues({ ...values, confirm: event.target.value })
              }
              required
            />
          </label>
          {error && (
            <p className="form-api-error" role="alert">
              {error}
            </p>
          )}
          <button className="button button-dark form-submit" disabled={loading}>
            {loading ? (
              <>
                <LoaderCircle className="spin" size={16} /> Creating...
              </>
            ) : (
              <>
                Register <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>
        <div className="auth-links">
          <span>
            Already registered? <Link href="/login">Login</Link>
          </span>
        </div>
      </section>
    </main>
  );
}
