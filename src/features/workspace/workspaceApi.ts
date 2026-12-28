import { api } from "../../services/api";

export interface Customer {
  id: string; name: string; email: string; phone?: string; address?: string; notes?: string;
}
export interface Quotation {
  id: string; customerId: string; customerName?: string; customerEmail?: string;
  title: string; description?: string; amount: string; currency: string;
  issueDate: string; expiryDate?: string | null; status: string;
}
export interface FollowUp {
  id: string; quotationId: string; quotationTitle?: string; customerName?: string;
  name: string; intervalDays: number; sequenceOrder: number; scheduledAt: string;
  status: string; paused: boolean;
}
export interface EmailTemplate {
  id: string; name: string; subject: string; body: string; isDefault: boolean;
}
export interface Dashboard {
  totalQuotations: number; pendingQuotations: number; overdueFollowUps: number; potentialRevenue: string;
}

export const workspaceApi = api.injectEndpoints({
  endpoints: (build) => ({
    getCustomers: build.query<Customer[], void>({ query: () => "/workspace/customers", providesTags: ["Customers"] }),
    saveCustomer: build.mutation<Customer, { id?: string; body: Omit<Customer, "id"> }>({
      query: ({ id, body }) => ({ url: id ? `/workspace/customers/${id}` : "/workspace/customers", method: id ? "PUT" : "POST", body }),
      invalidatesTags: ["Customers"]
    }),
    deleteCustomer: build.mutation<{ deleted: boolean }, string>({
      query: (id) => ({ url: `/workspace/customers/${id}`, method: "DELETE" }),
      invalidatesTags: ["Customers"]
    }),
    getQuotations: build.query<Quotation[], void>({ query: () => "/workspace/quotations", providesTags: ["Quotations"] }),
    saveQuotation: build.mutation<Quotation, { id?: string; body: Record<string, unknown> }>({
      query: ({ id, body }) => ({ url: id ? `/workspace/quotations/${id}` : "/workspace/quotations", method: id ? "PUT" : "POST", body }),
      invalidatesTags: ["Quotations"]
    }),
    deleteQuotation: build.mutation<{ deleted: boolean }, string>({
      query: (id) => ({ url: `/workspace/quotations/${id}`, method: "DELETE" }),
      invalidatesTags: ["Quotations"]
    }),
    getFollowUps: build.query<FollowUp[], void>({ query: () => "/workspace/follow-ups", providesTags: ["FollowUps"] }),
    saveFollowUp: build.mutation<FollowUp, { id?: string; body: Record<string, unknown> }>({
      query: ({ id, body }) => ({ url: id ? `/workspace/follow-ups/${id}` : "/workspace/follow-ups", method: id ? "PUT" : "POST", body }),
      invalidatesTags: ["FollowUps"]
    }),
    deleteFollowUp: build.mutation<{ deleted: boolean }, string>({
      query: (id) => ({ url: `/workspace/follow-ups/${id}`, method: "DELETE" }),
      invalidatesTags: ["FollowUps"]
    }),
    getTemplates: build.query<EmailTemplate[], void>({ query: () => "/workspace/templates", providesTags: ["Templates"] }),
    saveTemplate: build.mutation<EmailTemplate, { id?: string; body: Omit<EmailTemplate, "id"> }>({
      query: ({ id, body }) => ({ url: id ? `/workspace/templates/${id}` : "/workspace/templates", method: id ? "PUT" : "POST", body }),
      invalidatesTags: ["Templates"]
    }),
    deleteTemplate: build.mutation<{ deleted: boolean }, string>({
      query: (id) => ({ url: `/workspace/templates/${id}`, method: "DELETE" }),
      invalidatesTags: ["Templates"]
    }),
    getSettings: build.query<{ business: Record<string, unknown>; settings: Record<string, unknown> }, void>({
      query: () => "/workspace/settings", providesTags: ["Settings"]
    }),
    updateSettings: build.mutation<unknown, Record<string, unknown>>({
      query: (body) => ({ url: "/workspace/settings", method: "PUT", body }),
      invalidatesTags: ["Settings"]
    }),
    getDashboard: build.query<Dashboard, void>({ query: () => "/workspace/dashboard", providesTags: ["Quotations", "FollowUps"] })
  })
});

export const {
  useGetCustomersQuery, useSaveCustomerMutation, useDeleteCustomerMutation,
  useGetQuotationsQuery, useSaveQuotationMutation, useDeleteQuotationMutation,
  useGetFollowUpsQuery, useSaveFollowUpMutation, useDeleteFollowUpMutation,
  useGetTemplatesQuery, useSaveTemplateMutation, useDeleteTemplateMutation,
  useGetSettingsQuery, useUpdateSettingsMutation, useGetDashboardQuery
} = workspaceApi;
