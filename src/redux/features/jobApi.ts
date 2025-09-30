import {
  ApiResponse,
  Job,
  JobFilters,
  PaginatedResponse,
  User,
  CreateJobData,
} from "@/types";
import { api } from "../api/api";
import { tagTypes } from "../tabTypesList";

interface MyJobsFilters {
  searchTerm?: string;
  isActive?: boolean;
  type?: string;
  page?: number;
  limit?: number;
}

export const jobApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Job endpoints
    getJobs: builder.query<PaginatedResponse<Job>, JobFilters>({
      query: (filters) => ({
        url: "/job",
        params: filters,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.data.map(({ id }) => ({ type: tagTypes.job, id })),
              { type: tagTypes.job, id: "LIST" },
            ]
          : [{ type: tagTypes.job, id: "LIST" }],
    }),
    getJobById: builder.query<ApiResponse<Job>, string>({
      query: (id) => `/job/${id}`,
      providesTags: (result, error, id) => [{ type: tagTypes.job, id }],
    }),
    getMyJobs: builder.query<PaginatedResponse<Job>, MyJobsFilters>({
      query: (filters) => ({
        url: `/job/my-jobs`,
        params: filters,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.data.map(({ id }) => ({ type: tagTypes.job, id })),
              { type: tagTypes.job, id: "LIST" },
            ]
          : [{ type: tagTypes.job, id: "LIST" }],
    }),
    createJob: builder.mutation<ApiResponse<Job>, CreateJobData>({
      query: (data) => ({
        url: "/job",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [{ type: tagTypes.job, id: "LIST" }],
    }),
    updateJob: builder.mutation<
      ApiResponse<Job>,
      { id: string; data: Partial<Job> }
    >({
      query: ({ id, data }) => ({
        url: `/job/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: tagTypes.job, id },
        { type: tagTypes.job, id: "LIST" },
      ],
    }),
    updateJobStatus: builder.mutation<
      ApiResponse<Job>,
      { id: string; isActive: boolean }
    >({
      query: ({ id, isActive }) => ({
        url: `/job/${id}/status`,
        method: "PATCH",
        body: { isActive },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: tagTypes.job, id },
        { type: tagTypes.job, id: "LIST" },
      ],
    }),
    deleteJob: builder.mutation<ApiResponse<void>, string>({
      query: (id) => ({
        url: `/job/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: tagTypes.job, id: "LIST" }, tagTypes.job],
    }),
  }),
});

export const {
  useGetJobsQuery,
  useGetJobByIdQuery,
  useGetMyJobsQuery,
  useCreateJobMutation,
  useUpdateJobMutation,
  useUpdateJobStatusMutation,
  useDeleteJobMutation,
} = jobApi;
