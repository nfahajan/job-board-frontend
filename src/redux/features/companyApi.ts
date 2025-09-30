import { ApiResponse, Company } from "@/types";
import { api } from "../api/api";
import { tagTypes } from "../tabTypesList";

export const companyApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Get all companies
    getCompanies: builder.query<
      ApiResponse<Company[]>,
      { search?: string; page?: number; limit?: number }
    >({
      query: (params) => ({ url: "/company", params }),
      providesTags: (result) => [tagTypes.company],
    }),

    // Get company by ID
    getCompanyById: builder.query<ApiResponse<Company>, string>({
      query: (id) => `/company/${id}`,
      providesTags: (result, error, id) => [{ type: tagTypes.company, id }],
    }),

    // Create company
    createCompany: builder.mutation<ApiResponse<Company>, Partial<Company>>({
      query: (data) => ({
        url: "/company",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypes.company],
    }),

    // Update company
    updateCompany: builder.mutation<
      ApiResponse<Company>,
      { id: string; data: Partial<Company> }
    >({
      query: ({ id, data }) => ({
        url: `/company/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: tagTypes.company, id },
      ],
    }),

    // Update company with file upload
    updateCompanyWithFile: builder.mutation<
      ApiResponse<Company>,
      { id: string; formData: FormData }
    >({
      query: ({ id, formData }) => ({
        url: `/company/${id}`,
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: tagTypes.company, id },
      ],
    }),
  }),
});

export const {
  useGetCompaniesQuery,
  useGetCompanyByIdQuery,
  useCreateCompanyMutation,
  useUpdateCompanyMutation,
  useUpdateCompanyWithFileMutation,
} = companyApi;
