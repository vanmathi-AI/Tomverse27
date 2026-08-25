"use client";

import { ArrowLeft, ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

import { postCourseApplication, postInternshipApplication } from "@/lib/api";

type ApplicationKind = "course" | "internship";
type Values = {
  full_name: string;
  email: string;
  phone: string;
  current_status: string;
  message: string;
  program: string;
};
const statuses = [
  "Student",
  "Recent Graduate",
  "Working Professional",
  "Career Switcher",
  "Other",
];

export function ProgramApplicationForm({ kind }: { kind: ApplicationKind }) {
  const searchParams = useSearchParams();
  const [values, setValues] = useState<Values>({
    full_name: "",
    email: "",
    phone: "",
    current_status: "",
    message: "",
    program: searchParams.get("program") ?? "",
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function update(field: keyof Values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setError("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !values.full_name.trim() ||
      !/^\S+@\S+\.\S+$/.test(values.email) ||
      !values.phone.trim() ||
      !values.program.trim() ||
      !values.current_status
    ) {
      setError("Please complete all required fields with valid details.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      if (kind === "course") {
        await postCourseApplication({ ...values });
      } else {
        await postInternshipApplication({
          full_name: values.full_name,
          email: values.email,
          phone: values.phone,
          internship_title: values.program,
          current_status: values.current_status,
          message: values.message,
        });
      }
      setSubmitted(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "We could not submit your application.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <section className="contact-success">
        <span className="success-icon">
          <Check size={25} />
        </span>
        <div className="section-kicker">
          TomVerse <span>Application received</span>
        </div>
        <h1>
          We&apos;ll be in <em>touch.</em>
        </h1>
        <p>
          Your application has been saved successfully. Our team will review it
          and contact you shortly.
        </p>
        <Link className="button button-dark" href="/">
          <ArrowLeft size={16} /> Return home
        </Link>
      </section>
    );
  }

  const isInternship = kind === "internship";
  return (
    <main className="contact-page">
      <section className="contact-layout">
        <div className="contact-intro">
          <div className="section-kicker">
            TomVerse{" "}
            <span>
              {isInternship ? "Internship application" : "Course application"}
            </span>
          </div>
          <h1>
            Start your <em>next step.</em>
          </h1>
          <p>
            {isInternship
              ? "Apply for a TomVerse internship and build experience through real projects and mentorship."
              : "Tell us where you want to grow and we&apos;ll help you find the right learning path."}
          </p>
          <Link
            className="back-link"
            href={isInternship ? "/internships" : "/courses"}
          >
            <ArrowLeft size={16} /> Back to programs
          </Link>
        </div>
        <form className="application-form" onSubmit={submit} noValidate>
          <div className="form-heading">
            <span>01</span>
            <h2>
              {isInternship
                ? "Apply for an internship."
                : "Apply for a course."}
            </h2>
            <p>Required fields are marked with an asterisk.</p>
          </div>
          <div className="form-grid">
            <Field
              label="Full Name"
              value={values.full_name}
              onChange={(value) => update("full_name", value)}
              required
            />
            <Field
              label="Email"
              type="email"
              value={values.email}
              onChange={(value) => update("email", value)}
              required
            />
            <Field
              label="Phone Number"
              type="tel"
              value={values.phone}
              onChange={(value) => update("phone", value)}
              required
            />
            <Field
              label={
                isInternship
                  ? "Internship Program"
                  : "Course / Training Program"
              }
              value={values.program}
              onChange={(value) => update("program", value)}
              required
            />
            <label className="form-field">
              <span>Current Status *</span>
              <select
                value={values.current_status}
                onChange={(event) =>
                  update("current_status", event.target.value)
                }
              >
                <option value="">Choose an option</option>
                {statuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="form-field form-message">
            <span>
              Message <small>Optional</small>
            </span>
            <textarea
              value={values.message}
              onChange={(event) => update("message", event.target.value)}
              rows={5}
              placeholder="Tell us a little about your goals."
            />
          </label>
          {error && (
            <p className="form-api-error" role="alert">
              {error}
            </p>
          )}
          <button
            className="button button-dark form-submit"
            disabled={submitting}
            type="submit"
          >
            {submitting ? (
              <>
                <LoaderCircle className="spin" size={16} /> Sending...
              </>
            ) : (
              <>
                Submit application <ArrowUpRight size={16} />
              </>
            )}
          </button>
        </form>
      </section>
    </main>
  );
}

function Field({
  label,
  type = "text",
  value,
  onChange,
  required,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <label className="form-field">
      <span>
        {label}
        {required && " *"}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
      />
    </label>
  );
}
