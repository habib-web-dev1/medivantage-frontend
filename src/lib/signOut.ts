import { apiClient } from "./axios";
import { queryClient } from "./queryClient";
import { useAuthStore } from "@/store/authStore";

export async function signOut() {
  try {
    await apiClient.post("/auth/logout", {}, { timeout: 5000 });
  } catch {
    // Always clear this browser's local state if the API is offline.
  } finally {
    sessionStorage.removeItem("demoVisitor");
    queryClient.clear();
    document.cookie = "medivantage-role=; path=/; max-age=0";
    useAuthStore.getState().clearAuth();
    window.location.replace("/login");
  }
}
