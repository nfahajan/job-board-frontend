// User Types
export interface User {
  id: string;
  email: string;
  role: "jobSeeker" | "employer" | "admin";
  createdAt: string;
  updatedAt: string;
  profileImage?: string;
  profile?: Profile;
  companies?: CompanyMember[];
}

export interface Profile {
  id: string;
  firstName: string;
  lastName: string;
  phone?: string;
  address?: string;
  bio?: string;
  profileImage?: string;
  userId: string;
  user: User;
}

// Company Types
export interface Company {
  id: string;
  name: string;
  description?: string;
  website?: string;
  address?: string;
  logo?: string;
  createdAt: string;
  updatedAt: string;
  jobs?: Job[];
  members?: CompanyMember[];
}

export interface CompanyMember {
  id: string;
  role: string;
  userId: string;
  user: User;
  companyId: string;
  company: Company;
  createdAt: string;
}

// Job Types
export interface Job {
  id: string;
  title: string;
  description: string;
  location: string;
  salary?: number;
  type?: JobType;
  companyId: string;
  company: Company;
  createdAt: string;
  updatedAt: string;
  expiresAt?: string;
  isActive: boolean;
  applications?: Application[];
  skills?: string[];
}

export interface CreateJobData {
  title: string;
  description: string;
  location: string;
  salary?: number;
  type?: JobType;
  companyId: string;
  expiresAt?: string;
  skills?: string[];
}

export interface JobSkill {
  id: string;
  jobId: string;
  job: Job;
  skillId: string;
  skill: Skill;
}

export interface Skill {
  id: string;
  name: string;
  jobs?: JobSkill[];
}

export enum JobType {
  FULL_TIME = "FULL_TIME",
  PART_TIME = "PART_TIME",
  CONTRACT = "CONTRACT",
  INTERNSHIP = "INTERNSHIP",
  REMOTE = "REMOTE",
  TEMPORARY = "TEMPORARY",
}

// Application Types
export interface Application {
  id: string;
  coverLetter?: string;
  jobId: string;
  job: Job;
  userId: string;
  user: User;
  resumeId: string;
  resume: Resume;
  appliedAt: string;
  status: ApplicationStatus;
}

export enum ApplicationStatus {
  PENDING = "PENDING",
  REVIEWED = "REVIEWED",
  INTERVIEWING = "INTERVIEWING",
  OFFERED = "OFFERED",
  REJECTED = "REJECTED",
  HIRED = "HIRED",
}

// Resume Types
export interface Resume {
  id: string;
  title: string;
  fileUrl: string;
  userId: string;
  user: User;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
  applications?: Application[];
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
  };
}

export interface PaginatedResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: T[];
    meta: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  role: "jobSeeker" | "employer";
}

export interface ProfileFormData {
  firstName: string;
  lastName: string;
  phone?: string;
  address?: string;
  bio?: string;
}

export interface CompanyFormData {
  name: string;
  description?: string;
  website?: string;
  address?: string;
}

export interface JobFormData {
  title: string;
  description: string;
  location: string;
  salary?: number;
  type?: JobType;
  skills?: string[];
}

export interface ApplicationFormData {
  coverLetter?: string;
  resumeId: string;
}

export interface ResumeFormData {
  title: string;
  file: File;
  isDefault?: boolean;
}

// Search and Filter Types
export interface JobFilters {
  search?: string;
  location?: string;
  type?: JobType;
  minSalary?: number;
  maxSalary?: number;
  companyId?: string;
  skills?: string[];
  page?: number;
  limit?: number;
}

export interface CompanyFilters {
  search?: string;
  location?: string;
  page?: number;
  limit?: number;
}

// Dashboard Types
export interface DashboardStats {
  totalJobs: number;
  totalApplications: number;
  totalCompanies: number;
  totalUsers: number;
}

export interface JobSeekerStats {
  totalApplications: number;
  pendingApplications: number;
  interviewingApplications: number;
  shortlistedJobs: number;
}

export interface EmployerStats {
  totalJobs: number;
  activeJobs: number;
  totalApplications: number;
  totalViews: number;
}

// Notification Types
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
}

// UI State Types
export interface LoadingState {
  isLoading: boolean;
  error?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error?: string;
}

export interface JobState {
  jobs: Job[];
  currentJob: Job | null;
  isLoading: boolean;
  error?: string;
  filters: JobFilters;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CompanyState {
  companies: Company[];
  currentCompany: Company | null;
  isLoading: boolean;
  error?: string;
  filters: CompanyFilters;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApplicationState {
  applications: Application[];
  currentApplication: Application | null;
  isLoading: boolean;
  error?: string;
}

export interface ResumeState {
  resumes: Resume[];
  currentResume: Resume | null;
  isLoading: boolean;
  error?: string;
}

// Theme and UI Types
export interface ThemeState {
  theme: "light" | "dark";
}

export interface SidebarState {
  isOpen: boolean;
  isMobile: boolean;
}

export interface ModalState {
  isOpen: boolean;
  type?: string;
  data?: any;
}

// Form Validation Types
export interface FormErrors {
  [key: string]: string[];
}

export interface FormField {
  name: string;
  label: string;
  type:
    | "text"
    | "email"
    | "password"
    | "textarea"
    | "select"
    | "file"
    | "checkbox"
    | "radio";
  required?: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
  validation?: any;
}
