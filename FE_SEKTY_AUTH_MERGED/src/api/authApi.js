// One shared API module for Sign In, Sign Up, and Forgot Password.
// In local development, mock mode is ON by default so the UI works without a backend.
// Set VITE_USE_MOCK=false to use the real backend configured by VITE_API_URL.
import { post } from "./httpClient";
import { mockAuth } from "./mockAuth";
import { mockApi as mockPassword } from "./mockPassword";

const USE_MOCK = import.meta.env.DEV && import.meta.env.VITE_USE_MOCK !== "false";

export const login = (payload) =>
  USE_MOCK ? mockAuth.login(payload) : post("/auth/login", payload);

export const register = (payload) =>
  USE_MOCK ? mockAuth.register(payload) : post("/auth/register", payload);

export const checkEmail = (payload) =>
  USE_MOCK ? mockPassword.checkEmail(payload) : post("/auth/password/check-email", payload);

export const sendCode = (payload) =>
  USE_MOCK ? mockPassword.sendCode(payload) : post("/auth/password/send-code", payload);

export const verifyCode = (payload) =>
  USE_MOCK ? mockPassword.verifyCode(payload) : post("/auth/password/verify-code", payload);

export const resetPassword = (payload) =>
  USE_MOCK ? mockPassword.resetPassword(payload) : post("/auth/password/reset", payload);

export const isMockMode = USE_MOCK;
