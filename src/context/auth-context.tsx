import React, { createContext, useState, useEffect } from "react";

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  forgotPassword: (email: string) => Promise<boolean>;
  resetPassword: (token: string, password: string) => Promise<boolean>;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => false,
  register: async () => false,
  logout: () => {},
  forgotPassword: async () => false,
  resetPassword: async () => false,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay un usuario en localStorage al cargar la aplicación
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Error parsing stored user:", error);
        localStorage.removeItem("user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      // Simulación de llamada a API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // En un entorno real, aquí harías una llamada a tu API de autenticación
      // Por ahora, simulamos un login exitoso con datos de prueba
      if (email === "admin@example.com" && password === "password") {
        const userData: User = {
          id: "1",
          name: "Administrador",
          email: "admin@example.com",
          role: "admin",
        };
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        return true;
      } else if (email === "user@example.com" && password === "password") {
        const userData: User = {
          id: "2",
          name: "Usuario",
          email: "user@example.com",
          role: "user",
        };
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        return true;
      }

      return false;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      // Simulación de llamada a API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // En un entorno real, aquí harías una llamada a tu API de registro
      // Por ahora, simulamos un registro exitoso
      const userData: User = {
        id: Date.now().toString(),
        name,
        email,
        role: "user",
      };

      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      return true;
    } catch (error) {
      console.error("Register error:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const forgotPassword = async (): Promise<boolean> => {
    try {
      setIsLoading(true);
      // Simulación de llamada a API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // En un entorno real, aquí harías una llamada a tu API
      // Por ahora, simulamos un éxito
      return true;
    } catch (error) {
      console.error("Forgot password error:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (_token: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      // Simulación de llamada a API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // En un entorno real, aquí harías una llamada a tu API
      // Por ahora, simulamos un éxito
      return true;
    } catch (error) {
      console.error("Reset password error:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        forgotPassword,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
