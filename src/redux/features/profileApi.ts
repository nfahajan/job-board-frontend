import { ApiResponse, Profile } from "@/types";
import { api } from "../api/api";
import { tagTypes } from "../tabTypesList";

export const profileApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Get current user profile
    getProfile: builder.query<ApiResponse<Profile>, void>({
      query: () => "/profile",
      providesTags: [{ type: tagTypes.user, id: "PROFILE" }],
    }),

    // Update current user profile
    updateProfile: builder.mutation<ApiResponse<Profile>, Partial<Profile>>({
      query: (data) => ({
        url: "/profile",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [
        { type: tagTypes.user, id: "PROFILE" },
        { type: tagTypes.user, id: "CURRENT" },
      ],
    }),

    // Update profile with file upload
    updateProfileWithFile: builder.mutation<ApiResponse<Profile>, FormData>({
      query: (formData) => ({
        url: "/profile",
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: [
        { type: tagTypes.user, id: "PROFILE" },
        { type: tagTypes.user, id: "CURRENT" },
      ],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useUpdateProfileWithFileMutation,
} = profileApi;
