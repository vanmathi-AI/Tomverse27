"use client";

import { ArrowLeft, ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";

import { SiteNav } from "@/components/site-nav";
import {
  postCourseApplication,
  postInquiry,
  postInternshipApplication,
} from "@/lib/api";

const allPrograms = [
  "Full-Stack Web Development",
  "AI & Python Development",
  "UI/UX Design & Digital Product Prototyping",
  "Web Development Intern",
  "AI & Python Project Intern",
  "UI/UX & Visual Design Intern",
  "General Inquiry",
];

const statuses = [
  "Student",
  "Recent Graduate",
  "Working Professional",
  "Career Switcher",
  "Other",
];

type FormValues = {
  full_name: string;
  email: string;
  phone: string;
  program: string;
  current_status: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  full_name: "",
  email: "",
  phone: "",
  program: "",
  current_status: "",
  message: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.full_name.trim())
    errors.full_name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Please enter a valid email address.";
  if (!/^\+?[\d\s().-]{7,20}$/.test(values.phone))
    errors.phone = "Please enter a valid phone number.";
  if (!values.program) errors.program = "Please choose a program or topic.";
  if (!values.current_status)
    errors.current_status = "Please choose your current status.";
  return errors;
}

function ContactFormContent() {
  const searchParams = useSearchParams();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const queryProgram = searchParams.get("program");
    if (queryProgram) {
      const matched = allPrograms.find(
        (p) => p.toLowerCase() === queryProgram.toLowerCase(),
      );
      const program = matched ?? queryProgram;
      window.setTimeout(() => {
        setValues((prev) => ({ ...prev, program }));
      }, 0);
    }
  }, [searchParams]);

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setApiError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setIsSubmitting(true);
    setApiError("");

    const isInternship =
      searchParams.get("type") === "internship" ||
      values.program.toLowerCase().includes("intern");
    const isInquiry =
      searchParams.get("type") === "inquiry" ||
      values.program === "General Inquiry";

    try {
      if (isInternship) {
        await postInternshipApplication({
          full_name: values.full_name,
          email: values.email,
          phone: values.phone,
          internship_title: values.program,
          current_status: values.current_status,
          message: values.message,
        });
      } else if (isInquiry) {
        await postInquiry({
          name: values.full_name,
          email: values.email,
          phone: values.phone,
          subject: values.program,
          message:
            values.message || "General inquiry from website contact form.",
        });
      } else {
        await postCourseApplication({
          full_name: values.full_name,
          email: values.email,
          phone: values.phone,
          program: values.program,
          current_status: values.current_status,
          message: values.message,
        });
      }
      setSubmitted(true);
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : "We could not send your request. Please try again.";
      setApiError(msg);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <section className="contact-success">
        <span className="success-icon">
          <Check size={25} />
        </span>
        <div className="section-kicker">
          TomVerse <span>Thank you</span>
        </div>
        <h1>
          Application <em>received.</em>
        </h1>
        <p>
          Thanks for reaching out to TomVerse. We&apos;ll review your request
          and get back to you shortly.
        </p>
        <div className="contact-success-actions">
          <Link className="button button-dark" href="/courses">
            Explore more programs <ArrowUpRight size={16} />
          </Link>
          <Link className="back-link" href="/">
            <ArrowLeft size={16} /> Return home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="contact-layout">
      <div className="contact-intro">
        <div className="section-kicker">
          TomVerse <span>Start a conversation</span>
        </div>
        <h1>
          Let&apos;s find your <em>next step.</em>
        </h1>
        <p>
          Tell us what you want to learn, make or explore. We&apos;ll help you
          find the program that fits your direction.
        </p>
        <div className="contact-details">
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
        <Link className="back-link" href="/courses">
          <ArrowLeft size={16} /> Browse programs
        </Link>
      </div>

      <form className="application-form" onSubmit={handleSubmit} noValidate>
        <div className="form-heading">
          <span>01</span>
          <h2>Apply or ask a question.</h2>
          <p>Required fields are marked with an asterisk.</p>
        </div>
        <div className="form-grid">
          <Field
            label="Full Name"
            name="full_name"
            value={values.full_name}
            error={errors.full_name}
            onChange={updateField}
            required
          />
          <Field
            label="Email"
            name="email"
            type="email"
            value={values.email}
            error={errors.email}
            onChange={updateField}
            required
          />
          <Field
            label="Phone Number"
            name="phone"
            type="tel"
            value={values.phone}
            error={errors.phone}
            onChange={updateField}
            required
          />
          <SelectField
            label="Program / Inquiry Topic"
            name="program"
            value={values.program}
            options={allPrograms}
            error={errors.program}
            onChange={updateField}
            required
          />
          <SelectField
            label="Current Status"
            name="current_status"
            value={values.current_status}
            options={statuses}
            error={errors.current_status}
            onChange={updateField}
            required
          />
        </div>
        <label className="form-field form-message">
          <span>
            Message <small>Optional</small>
          </span>
          <textarea
            name="message"
            value={values.message}
            onChange={(event) => updateField("message", event.target.value)}
            rows={5}
            placeholder="What would you like to work on?"
          />
        </label>
        {apiError && (
          <p className="form-api-error" role="alert">
            {apiError}
          </p>
        )}
        <button
          className="button button-dark form-submit"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="spin" size={16} /> Sending...
            </>
          ) : (
            <>
              Send application <ArrowUpRight size={16} />
            </>
          )}
        </button>
      </form>
    </section>
  );
}

export default function ContactPage() {
  return (
    <main className="contact-page">
      <SiteNav active="contact" />
      <Suspense
        fallback={
          <div style={{ padding: "3rem", textAlign: "center" }}>
            Loading contact form...
          </div>
        }
      >
        <ContactFormContent />
      </Suspense>
    </main>
  );
}

function Field({
  label,
  name,
  type = "text",
  value,
  error,
  onChange,
  required,
}: {
  label: string;
  name: keyof FormValues;
  type?: string;
  value: string;
  error?: string;
  onChange: (name: keyof FormValues, value: string) => void;
  required?: boolean;
}) {
  return (
    <label className="form-field">
      <span>
        {label}
        {required && " *"}
      </span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
        aria-invalid={Boolean(error)}
      />
      {error && <small className="form-error">{error}</small>}
    </label>
  );
}

function SelectField({
  label,
  name,
  value,
  options,
  error,
  onChange,
  required,
}: {
  label: string;
  name: keyof FormValues;
  value: string;
  options: string[];
  error?: string;
  onChange: (name: keyof FormValues, value: string) => void;
  required?: boolean;
}) {
  return (
    <label className="form-field">
      <span>
        {label}
        {required && " *"}
      </span>
      <select
        name={name}
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
        aria-invalid={Boolean(error)}
      >
        <option value="">Choose an option</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <small className="form-error">{error}</small>}
    </label>
  );
}
