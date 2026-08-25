"use client";

import { ArrowLeft, ArrowRight, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { requestPasswordReset } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await requestPasswordReset(email);
      setMessage(response.message);
    } catch (resetError) {
      setError(
        resetError instanceof Error
          ? resetError.message
          : "We could not start the reset process.",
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
          TomVerse <span>Password reset</span>
        </div>
        <h1>
          Find your <em>way back.</em>
        </h1>
        <p>
          Enter your account email and we&apos;ll start the password reset
          process.
        </p>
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
          {message && (
            <p className="form-success" role="status">
              {message}
            </p>
          )}
          {error && (
            <p className="form-api-error" role="alert">
              {error}
            </p>
          )}
          <button className="button button-dark form-submit" disabled={loading}>
            {loading ? (
              <>
                <LoaderCircle className="spin" size={16} /> Sending...
              </>
            ) : (
              <>
                Continue <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>
        <Link className="back-link" href="/login">
          <ArrowLeft size={16} /> Back to login
        </Link>
      </section>
    </main>
  );
}
