"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { loginUser } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await loginUser(email.trim().toLowerCase(), password);
      localStorage.setItem("tomverse_access_token", response.access_token);
      router.push("/courses");
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : "Invalid email or password.",
      );
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="auth-page">
      <SiteNav />
      <section className="auth-panel">
        <div className="section-kicker">
          TomVerse <span>Member login</span>
        </div>
        <h1>
          Welcome <em>back.</em>
        </h1>
        <form className="application-form" onSubmit={submit}>
          <label className="form-field">
            <span>Email *</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label className="form-field">
            <span>Password *</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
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
                <LoaderCircle className="spin" size={16} /> Signing in...
              </>
            ) : (
              <>
                Login <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>
        <div className="auth-links">
          <Link href="/forgot-password">Forgot Password?</Link>
          <span>
            New here? <Link href="/register">Register</Link>
          </span>
        </div>
      </section>
    </main>
  );
}
