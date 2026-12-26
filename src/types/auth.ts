export interface AuthUser {
  id: string;
  businessId: string;
  email: string;
  name: string;
}

export interface Business {
  id: string;
  name: string;
  email?: string | null;
  defaultCurrency: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
  business: Business | null;
}
