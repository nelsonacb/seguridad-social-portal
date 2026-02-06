import { create } from "zustand";
import { authProvider, type User } from "../provider/auth";
import type { AuthState } from "@/interfaces";

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  loading: true,
  error: null,

  login: async (email: string, password: string) => {
    set({ loading: true, error: null });

    try {
      const result = await authProvider.login({ email, password });

      if (result.success) {
        // Después del login exitoso, obtener la información del usuario
        try {
          const user = await authProvider.getIdentity();
          if (user) {
            set({
              user,
              isAuthenticated: true,
              loading: false,
              error: null,
            });
            return; // Éxito completo
          } else {
            throw new Error("No se pudo obtener la información del usuario");
          }
        } catch (identityError: any) {
          // Error al obtener identidad después de login exitoso
          set({
            error:
              "Login exitoso pero no se pudo obtener la información del usuario",
            loading: false,
            isAuthenticated: false,
            user: null,
          });
          throw new Error("No se pudo obtener la información del usuario");
        }
      } else {
        // Login falló
        const errorMessage = result.error?.message || "Credenciales inválidas";
        set({
          error: errorMessage,
          loading: false,
          isAuthenticated: false,
          user: null,
        });
        throw new Error(errorMessage);
      }
    } catch (error: any) {
      // Manejo de errores de red, CORS, etc.
      let errorMessage = "Error al iniciar sesión";

      if (error.message) {
        errorMessage = error.message;
      } else if (
        error.code === "NETWORK_ERROR" ||
        error.name === "NetworkError"
      ) {
        errorMessage = "Error de conexión. Verifica tu conexión a internet.";
      } else if (error.response?.status >= 500) {
        errorMessage = "Error en el servidor. Contacte con el administrador.";
      }

      set({
        error: errorMessage,
        loading: false,
        isAuthenticated: false,
        user: null,
      });

      throw new Error(errorMessage);
    }
  },

  logout: async () => {
    set({ loading: true });
    try {
      await authProvider.logout();
      set({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      });
    } catch (error: any) {
      console.error("Logout error:", error);
      // Incluso si hay error en logout, limpiar el estado local
      set({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: "Error al cerrar sesión, pero se ha cerrado localmente",
      });
    }
  },

  checkAuth: async () => {
    set({ loading: true });
    try {
      const result = await authProvider.check();
      if (result.authenticated) {
        const user = await authProvider.getIdentity();
        if (user) {
          set({
            user,
            isAuthenticated: true,
            loading: false,
            error: null,
          });
        } else {
          set({
            user: null,
            isAuthenticated: false,
            loading: false,
            error: null,
          });
        }
      } else {
        set({
          user: null,
          isAuthenticated: false,
          loading: false,
          error: null,
        });
      }
    } catch (error: any) {
      console.error("Check auth error:", error);
      set({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      });
    }
  },

  setUser: (user: User | null) => set({ user, isAuthenticated: !!user }),
}));
