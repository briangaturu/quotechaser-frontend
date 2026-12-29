import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL || "https://quotechaser-backend-flsc.onrender.com/api",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("quotechaser_token");
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    }
  }),
  tagTypes: ["Auth", "Customers", "Quotations", "FollowUps", "Templates", "Settings"],
  endpoints: () => ({})
});
