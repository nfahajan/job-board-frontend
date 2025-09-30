import { ApiResponse, Application, Company, CompanyFilters, Job, JobFilters, PaginatedResponse, Resume, User } from "@/types";
import { api } from "../api/api";
import { tagTypes } from "../tabTypesList";

export const searchApi = api.injectEndpoints({
  endpoints: (builder) => ({
   // Search endpoints
   searchJobs: builder.query<PaginatedResponse<Job>, { query: string; filters?: JobFilters }>({
    query: ({ query, filters }) => ({
      url: '/search/jobs',
      params: { q: query, ...filters },
    }),
  }),
  searchCompanies: builder.query<PaginatedResponse<Company>, { query: string; filters?: CompanyFilters }>({
    query: ({ query, filters }) => ({
      url: '/search/companies',
      params: { q: query, ...filters },
    }),
  }),
  }),
});

export const {
  useSearchJobsQuery,
  useSearchCompaniesQuery,
} = searchApi;