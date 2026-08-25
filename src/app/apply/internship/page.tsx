"use client";

import { Suspense } from "react";
import { SiteNav } from "@/components/site-nav";
import { ProgramApplicationForm } from "@/components/program-application-form";

export default function InternshipApplicationPage() {
  return (
    <>
      <SiteNav active="internships" />
      <Suspense
        fallback={<p className="loading-state">Loading application...</p>}
      >
        <ProgramApplicationForm kind="internship" />
      </Suspense>
    </>
  );
}
