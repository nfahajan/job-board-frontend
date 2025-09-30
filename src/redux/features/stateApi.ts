import {
  ApiResponse,
  Application,
  Company,
  CompanyFilters,
  Job,
  JobFilters,
  PaginatedResponse,
  Resume,
  User,
} from "@/types";
import { api } from "../api/api";
import { tagTypes } from "../tabTypesList";

export const stateApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Stats endpoints
    getDashboardStats: builder.query<ApiResponse<any>, void>({
      query: () => "/stats/dashboard",
    }),
    getJobSeekerStats: builder.query<ApiResponse<any>, void>({
      query: () => "/stats/job-seeker",
    }),
    getEmployerStats: builder.query<ApiResponse<any>, void>({
      query: () => "/stats/employer",
    }),
    getAdminStats: builder.query<ApiResponse<any>, void>({
      query: () => "/stats/admin",
    }),
    // User management endpoints
    getAllUsers: builder.query<ApiResponse<User[]>, void>({
      query: () => "/user",
      providesTags: [tagTypes.user],
    }),
    getUserById: builder.query<ApiResponse<User>, string>({
      query: (id) => `/user/${id}`,
      providesTags: (result, error, id) => [{ type: tagTypes.user, id }],
    }),
    updateUser: builder.mutation<
      ApiResponse<User>,
      { id: string; data: Partial<User> }
    >({
      query: ({ id, data }) => ({
        url: `/user/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [tagTypes.user],
    }),
    deleteUser: builder.mutation<ApiResponse<any>, string>({
      query: (id) => ({
        url: `/user/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.user],
    }),
    // Admin job management endpoints
    getAllJobsAdmin: builder.query<PaginatedResponse<Job>, JobFilters>({
      query: (filters) => ({
        url: "/job/admin/all",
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
    updateJobAdmin: builder.mutation<
      ApiResponse<Job>,
      { id: string; data: Partial<Job> }
    >({
      query: ({ id, data }) => ({
        url: `/job/admin/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: tagTypes.job, id },
        { type: tagTypes.job, id: "LIST" },
      ],
    }),
    deleteJobAdmin: builder.mutation<ApiResponse<any>, string>({
      query: (id) => ({
        url: `/job/admin/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.job],
    }),
    // Admin company management endpoints
    getAllCompaniesAdmin: builder.query<ApiResponse<Company[]>, CompanyFilters>(
      {
        query: (filters) => ({
          url: "/company/admin/all",
          params: filters,
        }),
        providesTags: (result) => {
          const list = Array.isArray(result?.data)
            ? result!.data.map(({ id }) => ({ type: tagTypes.company, id }))
            : [];
          return [...list, { type: tagTypes.company, id: "LIST" }];
        },
      }
    ),
    updateCompanyAdmin: builder.mutation<
      ApiResponse<Company>,
      { id: string; data: Partial<Company> }
    >({
      query: ({ id, data }) => ({
        url: `/company/admin/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: tagTypes.company, id },
        { type: tagTypes.company, id: "LIST" },
      ],
    }),
    // Password change endpoint
    changePassword: builder.mutation<
      ApiResponse<any>,
      { currentPassword: string; newPassword: string }
    >({
      query: (data) => ({
        url: "/auth/change-password",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useGetDashboardStatsQuery,
  useGetJobSeekerStatsQuery,
  useGetEmployerStatsQuery,
  useGetAdminStatsQuery,
  useGetAllUsersQuery,
  useGetUserByIdQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useGetAllJobsAdminQuery,
  useUpdateJobAdminMutation,
  useDeleteJobAdminMutation,
  useGetAllCompaniesAdminQuery,
  useUpdateCompanyAdminMutation,
  useChangePasswordMutation,
} = stateApi;
