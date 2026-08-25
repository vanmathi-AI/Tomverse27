const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1"
).replace(/\/$/, "");

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const NETWORK_ERROR_MESSAGE =
  "TomVerse is temporarily unavailable. Please try again later.";

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
  try {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      let errorMessage = "An unexpected error occurred. Please try again.";
      try {
        const data = await response.json();
        if (typeof data.detail === "string") {
          errorMessage = data.detail;
        } else if (Array.isArray(data.detail) && data.detail.length > 0) {
          errorMessage = data.detail[0]?.msg ?? data.detail[0] ?? errorMessage;
        } else if (data.message) {
          errorMessage = data.message;
        }
      } catch {
        // Fallback for non-JSON responses
      }
      if (response.status === 401) {
        errorMessage = "Invalid email or password.";
      } else if (response.status === 409) {
        errorMessage = "Email is already registered.";
      } else if (response.status >= 500) {
        errorMessage = "Something went wrong. Please try again later.";
      }
      throw new ApiError(errorMessage, response.status);
    }

    if (response.status === 204) {
      return {} as T;
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(NETWORK_ERROR_MESSAGE, 0);
  }
}

async function adminRequest<T>(
  endpoint: string,
  token: string,
  options?: RequestInit,
): Promise<T> {
  return request<T>(endpoint, {
    ...options,
    headers: { Authorization: `Bearer ${token}`, ...options?.headers },
  });
}

export type ApiCourse = {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  category: string;
  skills?: string[];
  duration?: string;
  level: string;
  thumbnail_url?: string;
  status: string;
  created_at: string;
  updated_at: string;
};

export type ApiInternship = {
  id: string;
  title: string;
  slug: string;
  description: string;
  duration: string;
  mode: string;
  highlights?: string[];
  status: string;
  created_at: string;
  updated_at: string;
};

export type CourseApplicationPayload = {
  full_name: string;
  email: string;
  phone: string;
  program: string;
  current_status: string;
  message?: string;
};

export type InternshipApplicationPayload = {
  full_name: string;
  email: string;
  phone: string;
  internship_title: string;
  current_status: string;
  message?: string;
};

export type InquiryPayload = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
};

export type AuthResponse = {
  access_token: string;
  token_type: string;
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  is_active: boolean;
};
export type AdminApplication = {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  program?: string;
  internship_title?: string;
  current_status: string;
  message?: string;
  status: string;
  created_at: string;
};
export type AdminInquiry = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
};
export type DashboardStats = {
  total_courses: number;
  active_internships: number;
  total_course_applications: number;
  total_internship_applications: number;
  total_inquiries: number;
  recent_applications: Array<{
    id: string;
    name: string;
    program: string;
    status: string;
    created_at: string;
  }>;
  recent_inquiries: Array<{
    id: string;
    name: string;
    subject: string;
    status: string;
    created_at: string;
  }>;
};

export async function adminLogin(email: string, password: string) {
  return request<{ access_token: string; token_type: string }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function fetchAdminStats(token: string) {
  return adminRequest<DashboardStats>("/admin/stats", token);
}
export function fetchAdminUser(token: string) {
  return adminRequest<AdminUser>("/auth/me", token);
}
export function fetchAdminCourses(token: string) {
  return adminRequest<ApiCourse[]>("/admin/courses", token);
}
export function fetchAdminInternships(token: string) {
  return adminRequest<ApiInternship[]>("/admin/internships", token);
}
export function fetchAdminApplications(token: string) {
  return adminRequest<AdminApplication[]>("/applications?limit=100", token);
}
export function fetchAdminInternshipApplications(token: string) {
  return adminRequest<AdminApplication[]>(
    "/internship-applications?limit=100",
    token,
  );
}
export function fetchAdminInquiries(token: string) {
  return adminRequest<AdminInquiry[]>("/enquiries?limit=100", token);
}

export function updateAdminApplication(
  token: string,
  id: string,
  status: string,
) {
  return adminRequest(`/applications/${id}`, token, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
export function updateAdminInternshipApplication(
  token: string,
  id: string,
  status: string,
) {
  return adminRequest(`/internship-applications/${id}`, token, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
export function updateAdminInquiry(token: string, id: string, status: string) {
  return adminRequest(`/enquiries/${id}`, token, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
export function createAdminCourse(
  token: string,
  payload: Omit<
    ApiCourse,
    "id" | "slug" | "status" | "created_at" | "updated_at"
  >,
) {
  return adminRequest<ApiCourse>("/courses", token, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
export function createAdminInternship(
  token: string,
  payload: Omit<
    ApiInternship,
    "id" | "slug" | "status" | "created_at" | "updated_at"
  >,
) {
  return adminRequest<ApiInternship>("/internships", token, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateAdminCourse(
  token: string,
  id: string,
  payload: Partial<ApiCourse>,
) {
  return adminRequest<ApiCourse>(`/courses/${id}`, token, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function updateAdminInternship(
  token: string,
  id: string,
  payload: Partial<ApiInternship>,
) {
  return adminRequest<ApiInternship>(`/internships/${id}`, token, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export async function fetchCourses(): Promise<ApiCourse[]> {
  return request<ApiCourse[]>("/courses");
}

export async function fetchCourseBySlug(slug: string): Promise<ApiCourse> {
  return request<ApiCourse>(`/courses/${slug}`);
}

export async function fetchInternships(): Promise<ApiInternship[]> {
  return request<ApiInternship[]>("/internships");
}

export async function postCourseApplication(payload: CourseApplicationPayload) {
  return request("/applications", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function postInternshipApplication(
  payload: InternshipApplicationPayload,
) {
  return request("/internship-applications", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function postInquiry(payload: InquiryPayload) {
  return request("/enquiries", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function registerUser(payload: {
  name: string;
  email: string;
  password: string;
  confirm_password: string;
}) {
  return request<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function loginUser(email: string, password: string) {
  return request<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function requestPasswordReset(email: string) {
  return request<{ message: string }>("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}
