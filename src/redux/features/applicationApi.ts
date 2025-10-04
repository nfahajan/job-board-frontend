import { ApiResponse, Application } from "@/types";
import { api } from "../api/api";
import { tagTypes } from "../tabTypesList";

export interface CreateApplicationData {
  jobId: string;
  resumeId: string;
  coverLetter?: string;
}

export interface ApplicationFilters {
  page?: number;
  limit?: number;
  status?: string;
}

export interface JobSeekerStats {
  totalApplications: number;
  pendingApplications: number;
  interviewingApplications: number;
  offeredApplications: number;
  rejectedApplications: number;
  acceptedApplications: number; // HIRED
  recentApplications: Application[];
}

export interface MonthlyStats {
  month: string;
  count: number;
}

export const applicationApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Get my applications
    getMyApplications: builder.query<
      ApiResponse<Application[]>,
      ApplicationFilters
    >({
      query: (filters = {}) => ({
        url: "/application/my-applications",
        params: filters,
      }),
      providesTags: (result) => {
        const items = Array.isArray(result?.data) ? result!.data : [];
        return [
          ...items.map(({ id }) => ({ type: tagTypes.application, id })),
          { type: tagTypes.application, id: "LIST" },
        ];
      },
    }),

    // Get application by ID
    getApplicationById: builder.query<ApiResponse<Application>, string>({
      query: (id) => `/application/${id}`,
      providesTags: (result, error, id) => [{ type: tagTypes.application, id }],
    }),

    // Create application
    createApplication: builder.mutation<
      ApiResponse<Application>,
      CreateApplicationData
    >({
      query: (data) => ({
        url: "/application",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [
        { type: tagTypes.application, id: "LIST" },
        { type: tagTypes.job, id: "LIST" },
      ],
    }),

    // Update application status (for employers)
    updateApplicationStatus: builder.mutation<
      ApiResponse<Application>,
      { applicationId: string; status: string }
    >({
      query: ({ applicationId, status }) => ({
        url: `/application/${applicationId}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: (result, error, { applicationId }) => [
        { type: tagTypes.application, id: applicationId },
        { type: tagTypes.application, id: "LIST" },
      ],
    }),

    // Delete application
    deleteApplication: builder.mutation<ApiResponse<void>, string>({
      query: (id) => ({
        url: `/application/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [
        { type: tagTypes.application, id: "LIST" },
        { type: tagTypes.job, id: "LIST" },
      ],
    }),

    // Get job applications (for employers)
    getJobApplications: builder.query<ApiResponse<Application[]>, string>({
      query: (jobId) => `/application/job/${jobId}`,
      providesTags: (result) => {
        const items = Array.isArray(result?.data) ? result!.data : [];
        return [
          ...items.map(({ id }) => ({ type: tagTypes.application, id })),
          { type: tagTypes.application, id: "LIST" },
        ];
      },
    }),

    // Employer: all applications across owned jobs
    getEmployerApplications: builder.query<ApiResponse<Application[]>, void>({
      query: () => `/application/employer/my-applications`,
      providesTags: (result) => {
        const items = Array.isArray(result?.data) ? result!.data : [];
        return [
          ...items.map(({ id }) => ({ type: tagTypes.application, id })),
          { type: tagTypes.application, id: "LIST" },
        ];
      },
    }),

    // Employer dashboard stats
    getEmployerStats: builder.query<
      ApiResponse<{
        totalJobs: number;
        activeJobs: number;
        totalApplications: number;
        pendingApplications: number;
        recentApplications: Application[];
      }>,
      void
    >({
      query: () => ({ url: "/application/employer/stats" }),
      providesTags: [{ type: tagTypes.application, id: "EMPLOYER_STATS" }],
    }),

    // Job seeker dashboard stats
    getMyStats: builder.query<ApiResponse<JobSeekerStats>, void>({
      query: () => ({ url: "/application/my-stats" }),
      providesTags: [{ type: tagTypes.application, id: "STATS" }],
    }),

    // Monthly application stats for chart
    getMonthlyStats: builder.query<ApiResponse<MonthlyStats[]>, void>({
      query: () => ({ url: "/application/monthly-stats" }),
      providesTags: [{ type: tagTypes.application, id: "MONTHLY_STATS" }],
    }),
  }),
});

export const {
  useGetMyApplicationsQuery,
  useGetApplicationByIdQuery,
  useCreateApplicationMutation,
  useUpdateApplicationStatusMutation,
  useDeleteApplicationMutation,
  useGetJobApplicationsQuery,
  useGetEmployerApplicationsQuery,
  useGetMyStatsQuery,
  useGetEmployerStatsQuery,
  useGetMonthlyStatsQuery,
} = applicationApi;
