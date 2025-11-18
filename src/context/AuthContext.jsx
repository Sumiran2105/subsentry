// src/context/AuthContext.jsx
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  // Load user from localStorage (persistent mock login)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("subsentry_user");
    return saved ? JSON.parse(saved) : null;
  });

  // SIGNUP
  const signup = (email, password) => {
    return new Promise((resolve, reject) => {
      const existing = localStorage.getItem("subsentry_user");

      if (existing) {
        reject(new Error("User already exists. Please log in."));
      } else {
        const newUser = { email, password };
        localStorage.setItem("subsentry_user", JSON.stringify(newUser));
        setUser(newUser);
        resolve(newUser);
      }
    });
  };

  // LOGIN
  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      const saved = localStorage.getItem("subsentry_user");

      if (!saved) {
        reject(new Error("No account found. Please sign up first."));
        return;
      }

      const savedUser = JSON.parse(saved);

      if (savedUser.email === email && savedUser.password === password) {
        setUser(savedUser);
        resolve(savedUser);
      } else {
        reject(new Error("Email or password is incorrect."));
      }
    });
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
