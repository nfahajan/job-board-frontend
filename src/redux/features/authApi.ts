import { ApiResponse } from "@/types";
import { api } from "../api/api";
import { tagTypes } from "../tabTypesList";

interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Change password
    changePassword: builder.mutation<
      ApiResponse<{ message: string }>,
      ChangePasswordData
    >({
      query: (data) => ({
        url: "/auth/change-password",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [{ type: tagTypes.user, id: "CURRENT" }],
    }),
  }),
});

export const { useChangePasswordMutation } = authApi;
