import { api } from "../../services/api";
import type { AuthResponse } from "../../types/auth";

export const authApi = api.injectEndpoints({
  endpoints: (build) => ({
    register: build.mutation<AuthResponse, {
      name: string;
      businessName: string;
      email: string;
      password: string;
    }>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
      invalidatesTags: ["Auth"]
    }),
    login: build.mutation<AuthResponse, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
      invalidatesTags: ["Auth"]
    }),
    getMe: build.query<{ user: AuthResponse["user"]; business: AuthResponse["business"] }, void>({
      query: () => "/auth/me",
      providesTags: ["Auth"]
    }),
    logout: build.mutation<{ message: string }, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
      invalidatesTags: ["Auth"]
    })
  })
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useGetMeQuery,
  useLogoutMutation
} = authApi;
