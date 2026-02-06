import { toast } from "react-toastify";
import { BsFillPersonCheckFill } from "react-icons/bs";
import { axiosInstance } from "./axios";

// Definición de tipos
export interface IRole {
  id: string | number;
  name: string;
  description?: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  username: string;
  avatar: string;
  active: boolean;
  createdAt: string | null;
}

export interface AuthProvider {
  login: (params: LoginParams) => Promise<AuthResponse>;
  register: (params: RegisterParams) => Promise<AuthResponse>;
  forgotPassword: (params: ForgotPasswordParams) => Promise<AuthResponse>;
  updatePassword: (params: UpdatePasswordParams) => Promise<AuthResponse>;
  logout: () => Promise<LogoutResponse>;
  check: () => Promise<CheckResponse>;
  getIdentity: () => Promise<User | null>;
  getPermissions: () => Promise<any>;
  onError: (error: any) => Promise<OnErrorResponse>;
}

// Tipos auxiliares para parámetros y respuestas
export interface LoginParams {
  providerName?: string;
  email?: string;
  password?: string;
  remember?: boolean;
  accessToken?: string;
  refreshToken?: string;
}

export interface RegisterParams {
  providerName?: string;
  email?: string;
  password?: string;
  name?: string;
  remember?: boolean;
}

export interface ForgotPasswordParams {
  email: string;
}

export interface UpdatePasswordParams {
  password: string;
  token: string;
}

export interface AuthResponse {
  success: boolean;
  redirectTo?: string;
  error?: Error | { message: string; name: string };
}

export interface LogoutResponse {
  success: boolean;
  authenticated?: boolean;
  logout?: boolean;
  redirectTo: string;
}

export interface CheckResponse {
  authenticated: boolean;
  redirectTo?: string;
  logout?: boolean;
  error?: { message: string; name: string };
}

export interface OnErrorResponse {
  logout?: boolean;
  redirectTo?: string;
  error?: any;
}

export const authProvider: AuthProvider = {
  login: async ({
    providerName,
    email,
    password,
    accessToken,
    refreshToken,
  }: LoginParams) => {
    try {
      if (accessToken && refreshToken) {
        localStorage.setItem("access_token", accessToken);
        localStorage.setItem("refresh_token", refreshToken);
        const checkResult = await authProvider.check();
        if (checkResult.authenticated) {
          return {
            success: true,
            redirectTo: "/",
          };
        }
      }

      if (providerName) {
        window.location.href = `${
          import.meta.env.API_GATEWAY_INGRESS
        }/auth/login/wso2`;
        return {
          success: true,
        };
      }

      // Configurar timeout para la petición
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 25000); // 25 segundos

      try {
        const { data, status } = await axiosInstance.post(
          "/auth/login",
          { email: email, password },
          {
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
          }
        );

        clearTimeout(timeoutId);

        if (status === 200) {
          const { accessToken, refreshToken, user } = data;
          if (accessToken && user) {
            // Guardar tokens
            localStorage.setItem("access_token", accessToken);
            localStorage.setItem("refresh_token", refreshToken);
            // Guardar información del usuario temporalmente para getIdentity
            localStorage.setItem("user_data", JSON.stringify(user));

            toast.success("Login successfully", {
              position: "top-right",
              icon: <BsFillPersonCheckFill />,
              theme: "dark",
            });

            return {
              success: true,
              redirectTo: "/",
            };
          }
        }

        await authProvider.logout();
        return {
          success: false,
          error: new Error("User not authorized."),
        };
      } catch (requestError: any) {
        clearTimeout(timeoutId);

        // Manejo específico de errores de red
        if (requestError.name === "AbortError") {
          throw new Error(
            "Tiempo de espera agotado. Verifica tu conexión a internet."
          );
        }

        if (requestError.code === "NETWORK_ERROR" || !requestError.response) {
          throw new Error(
            "Error de conexión. Verifica tu conexión a internet y que el servidor esté disponible."
          );
        }

        if (requestError.response?.status >= 500) {
          toast.error(
            "Error en el servidor. Falla la autenticación. Contacte con el administrador",
            {
              position: "top-right",
              theme: "dark",
            }
          );
          throw new Error(
            "Falla la autenticación. Contacte con el administrador"
          );
        }

        if (requestError.response?.status === 401) {
          throw new Error(
            "Credenciales inválidas. Por favor, verifica tu correo y contraseña."
          );
        }

        throw new Error(requestError.message || "Error al iniciar sesión");
      }
    } catch (error: any) {
      console.error("Auth provider login error:", error);

      return {
        success: false,
        error: {
          message: error.message || "Login failed",
          name: error.name || "AuthError",
        },
      };
    }
  },

  register: async ({ providerName, email, password, name }: RegisterParams) => {
    try {
      if (providerName) {
        window.location.href = `${
          import.meta.env.API_GATEWAY_INGRESS
        }/auth/register/wso2`;
        return {
          success: true,
        };
      }

      const { data, status } = await axiosInstance.post(
        "/auth/register",
        {
          email,
          password,
          name: name,
        },
        { headers: { "Content-Type": "application/json" } }
      );

      if (status !== 200) {
        return {
          success: false,
          ...data.error,
        };
      }

      const { user, access_token, refresh_token } = data;
      if (user) {
        localStorage.setItem("access_token", access_token);
        localStorage.setItem("refresh_token", refresh_token);
        return {
          success: true,
          redirectTo: `/login?email=${email}`,
        };
      }

      return {
        success: false,
        error: new Error("Register failed"),
      };
    } catch (error: any) {
      return {
        success: false,
        error: {
          message: "message" in error ? error.message : "Register failed",
          name: "name" in error ? error.name : "Invalid email or password",
        },
      };
    }
  },

  forgotPassword: async ({ email }) => {
    try {
      const { data, status } = await axiosInstance.post(
        "/auth/forgot-password",
        { email },
        { headers: { "Content-Type": "application/json" } }
      );

      if (status !== 200) {
        return {
          success: false,
          ...data.error,
        };
      }

      if (data) {
        toast.success(`Reset password code sent to "${email}"`, {
          position: "top-right",
          theme: "dark",
        });
        return {
          success: true,
          redirectTo: "/update-password",
        };
      }

      return {
        success: false,
        error: new Error("Forgot Password password failed"),
      };
    } catch (error: any) {
      return {
        success: false,
        error,
      };
    }
  },

  updatePassword: async ({ password, token }) => {
    try {
      const { data, status } = await axiosInstance.post(
        "/auth/update-password",
        { password, reset_token: token },
        { headers: { "Content-Type": "application/json" } }
      );

      if (status !== 200) {
        return {
          success: false,
          ...data.error,
        };
      }

      if (data) {
        toast.success("Password updated successfully", {
          position: "top-right",
          theme: "dark",
        });
        return {
          success: true,
          redirectTo: "/login",
        };
      }

      return {
        success: false,
        error: new Error("Update Password password failed"),
      };
    } catch (error: any) {
      return {
        success: false,
        error,
      };
    }
  },

  logout: async () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user_data");
    return {
      success: true,
      authenticated: false,
      logout: true,
      redirectTo: "/",
    };
  },

  check: async () => {
    const access_token = localStorage.getItem("access_token");
    const authenticated = !["", null, "null", undefined, "undefined"].includes(
      access_token
    );

    if (authenticated) {
      return {
        authenticated: true,
      };
    } else {
      return {
        authenticated: false,
        logout: true,
        error: {
          message: "Check failed",
          name: "Not authenticated",
        },
        redirectTo: "/login",
      };
    }
  },

  getIdentity: async (): Promise<User | null> => {
    try {
      const access_token = localStorage.getItem("access_token");
      const authenticated = ![
        "",
        null,
        "null",
        undefined,
        "undefined",
      ].includes(access_token);

      if (!authenticated) {
        return null;
      }

      // Primero intentar obtener datos del localStorage (guardados durante login)
      const userData = localStorage.getItem("user_data");
      if (userData) {
        try {
          const user = JSON.parse(userData);
          return {
            ...user,
            avatar: user?.avatar ?? "images/user-default-img.png",
          };
        } catch (e) {
          console.error("Error parsing user data from localStorage:", e);
        }
      }

      // Si no hay datos en localStorage, intentar obtenerlos del servidor
      try {
        const { data, status } = await axiosInstance.get("/auth/me");
        if (status === 200 && data) {
          const user = {
            ...data,
            avatar: data?.avatar ?? "images/user-default-img.png",
          };
          // Guardar en localStorage para futuras consultas
          localStorage.setItem("user_data", JSON.stringify(user));
          return user;
        }
      } catch (error) {
        console.error("Error fetching user identity from server:", error);
      }

      return null;
    } catch (error: any) {
      console.error("Error in getIdentity:", error);
      return null;
    }
  },

  getPermissions: async () => {
    function extractRoleInfoFromToken(token: string | null): IRole | null {
      if (!token) return null;
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.roles || null;
      } catch (error) {
        console.error("Error parsing JWT token:", error);
        return null;
      }
    }

    const access_token = localStorage.getItem("access_token");
    const roleInfo = extractRoleInfoFromToken(access_token);
    if (roleInfo) {
      return roleInfo.id;
    }

    try {
      const { data, status } = await axiosInstance.get("/users/me");
      if (status !== 200 || !data?.user) {
        return {
          authenticated: false,
          redirectTo: "/login",
        };
      }
      return ["admin"];
    } catch (error) {
      return {
        authenticated: false,
        redirectTo: "/login",
      };
    }
  },

  onError: async (error: any) => {
    if (error.response?.status === 401) {
      return {
        logout: true,
        redirectTo: "/login",
      };
    }
    return { error };
  },
};
