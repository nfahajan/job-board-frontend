import { ApiResponse, Application, Company, CompanyFilters, Job, JobFilters, PaginatedResponse, Resume, User } from "@/types";
import { api } from "../api/api";
import { tagTypes } from "../tabTypesList";

export const resumeApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Resume endpoints
    getResumes: builder.query<ApiResponse<Resume[]>, void>({
      query: () => '/resume',
      providesTags: [tagTypes.resume],
    }),
    getResumeById: builder.query<ApiResponse<Resume>, string>({
      query: (id) => `/resume/${id}`,
      providesTags: (result, error, id) => [{ type: tagTypes.resume, id }],
    }),
    createResume: builder.mutation<ApiResponse<Resume>, FormData>({
      query: (data) => ({
        url: '/resume',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [tagTypes.resume],
    }),
    updateResume: builder.mutation<ApiResponse<Resume>, { id: string; data: Partial<Resume> }>({
      query: ({ id, data }) => ({
        url: `/resume/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: tagTypes.resume, id }],
    }),
    deleteResume: builder.mutation<ApiResponse<void>, string>({
      query: (id) => ({
        url: `/resume/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [tagTypes.resume],
    }),
    setDefaultResume: builder.mutation<ApiResponse<Resume>, string>({
      query: (id) => ({
        url: `/resume/${id}/default`,
        method: 'PUT',
      }),
      invalidatesTags: [tagTypes.resume],
    }),
  }),
});

export const {
  useGetResumesQuery,
  useGetResumeByIdQuery,
  useCreateResumeMutation,
  useUpdateResumeMutation,
  useDeleteResumeMutation,
  useSetDefaultResumeMutation,
} = resumeApi;