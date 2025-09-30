import { ApiResponse, User } from "@/types";
import { api } from "../api/api";
import { tagTypes } from "../tabTypesList";

export const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Get current user profile
    getMe: builder.query<ApiResponse<User>, void>({
      query: () => "/user/me",
      providesTags: [{ type: tagTypes.user, id: "CURRENT" }],
    }),

    // Update current user profile
    updateMe: builder.mutation<ApiResponse<User>, Partial<User>>({
      query: (data) => ({
        url: "/user/me",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [{ type: tagTypes.user, id: "CURRENT" }],
    }),
  }),
});

export const { useGetMeQuery, useUpdateMeMutation } = userApi;
