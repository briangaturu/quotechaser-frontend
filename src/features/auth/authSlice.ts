import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthResponse, AuthUser, Business } from "../../types/auth";

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  business: Business | null;
}

const storedUser = localStorage.getItem("quotechaser_user");
const storedBusiness = localStorage.getItem("quotechaser_business");

const initialState: AuthState = {
  token: localStorage.getItem("quotechaser_token"),
  user: storedUser ? JSON.parse(storedUser) : null,
  business: storedBusiness ? JSON.parse(storedBusiness) : null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<AuthResponse>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.business = action.payload.business;
      localStorage.setItem("quotechaser_token", action.payload.token);
      localStorage.setItem("quotechaser_user", JSON.stringify(action.payload.user));
      localStorage.setItem("quotechaser_business", JSON.stringify(action.payload.business));
    },
    clearCredentials(state) {
      state.token = null;
      state.user = null;
      state.business = null;
      localStorage.removeItem("quotechaser_token");
      localStorage.removeItem("quotechaser_user");
      localStorage.removeItem("quotechaser_business");
    }
  }
});

export const { setCredentials, clearCredentials } = authSlice.actions;
export default authSlice.reducer;
