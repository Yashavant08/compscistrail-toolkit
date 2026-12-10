import { apiRequest } from "./api";
import { setTokens, clearTokens, getAccessToken } from "./jwt";

export async function loginUser(credentials) {
  // Exact endpoint client/backend setup ke hisaab se confirm kar sakte hain
  const data = await apiRequest("/auth/login/", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

  setTokens({
    access: data.access || data.token || "",
    refresh: data.refresh || "",
  });

  return data;
}

export function logoutUser() {
  clearTokens();
}

export function isAuthenticated() {
  return Boolean(getAccessToken());
}