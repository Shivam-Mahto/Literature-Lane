import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser } from "../service/AuthService";
import { CircularProgress } from "@mui/material";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = Boolean(currentUser);

  useEffect(() => {
    getCurrentUser()
      .then((userData) => {
        if (userData) setCurrentUser(userData);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const login = (userData) => {
    setCurrentUser(userData);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ currentUser, setCurrentUser, isAuthenticated, login, logout }}
    >
      {loading ? (
        <div className="w-full h-screen flex items-center justify-center">
          <CircularProgress size={32} sx={{ color: "#111827" }} />
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
