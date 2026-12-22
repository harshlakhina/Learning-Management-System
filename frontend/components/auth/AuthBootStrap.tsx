import { authApi } from "@/features/auth/authApi";
import { clearAuthState, useAuthStore } from "@/features/auth/authStore";
import { useEffect } from "react";

export default function AuthBootStrap() {
  const { token, setUser, setToken, setLoading, setAuthChecked } =
    useAuthStore();

  useEffect(() => {
    const validateSession = async () => {
      const persistedToken =
        typeof window !== "undefined"
          ? localStorage.getItem("token") || token
          : token;

      if (!persistedToken) {
        clearAuthState();
        return;
      }

      setLoading(true);

      try {
        const response = await authApi.getCurrentUser();

        setToken(persistedToken);
        setUser(response.data.user);
        setAuthChecked(true);
      } catch (error) {
        clearAuthState();
      } finally {
        setLoading(false);
      }
    };

    validateSession();
  }, [setAuthChecked, setLoading, setToken, setUser, token]);

  return null;
}
