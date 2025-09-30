import { api } from './api'
import { tagTypes } from '../tabTypesList'

export const jobApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Get all jobs with pagination and filters
    getJobs: builder.query<any, { 
      page?: number
      limit?: number
      search?: string
      location?: string
      type?: string
      minSalary?: number
      maxSalary?: number
      companyId?: string
    }>({
      query: (params) => ({
        url: '/job',
        params,
      }),
      providesTags: [tagTypes.job],
    }),

    // Get job by ID
    getJobById: builder.query<any, string>({
      query: (id) => `/job/${id}`,
      providesTags: (result, error, id) => [{ type: tagTypes.job as any, id }],
    }),

    // Create new job (for employers)
    createJob: builder.mutation<any, any>({
      query: (jobData) => ({
        url: '/job',
        method: 'POST',
        body: jobData,
      }),
      invalidatesTags: [tagTypes.job],
    }),

    // Update job
    updateJob: builder.mutation<any, { id: string; data: any }>({
      query: ({ id, data }) => ({
        url: `/job/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: tagTypes.job as any, id },
        tagTypes.job,
      ],
    }),

    // Delete job
    deleteJob: builder.mutation<void, string>({
      query: (id) => ({
        url: `/job/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [tagTypes.job],
    }),

    // Search jobs
    searchJobs: builder.query<any, { query: string; filters?: any }>({
      query: ({ query, filters }) => ({
        url: '/job/search',
        params: { q: query, ...filters },
      }),
      providesTags: [tagTypes.search, tagTypes.job],
    }),

    // Get jobs by company
    getJobsByCompany: builder.query<any, { companyId: string; page?: number; limit?: number }>({
      query: ({ companyId, ...params }) => ({
        url: `/job/company/${companyId}`,
        params,
      }),
      providesTags: [tagTypes.job, tagTypes.company],
    }),

    // Toggle job active status
    toggleJobStatus: builder.mutation<any, { id: string; isActive: boolean }>({
      query: ({ id, isActive }) => ({
        url: `/job/${id}/status`,
        method: 'PATCH',
        body: { isActive },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: tagTypes.job as any, id },
        tagTypes.job,
      ],
    }),
  }),
  overrideExisting: false,
})

export const {
  useGetJobsQuery,
  useGetJobByIdQuery,
  useCreateJobMutation,
  useUpdateJobMutation,
  useDeleteJobMutation,
  useSearchJobsQuery,
  useGetJobsByCompanyQuery,
  useToggleJobStatusMutation,
} = jobApi 