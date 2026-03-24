import { useState } from "react";
import { AuthContext } from "./authContext";
import { users } from "../data/users";
import { setLS, getLS, clearLS } from "../utils/localStorage";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!foundUser) {
      alert("Invalid credentials");
      return;
    }

    setUser(foundUser);
    setLS("user", foundUser);
  };

  const logout = () => {
    setUser(null);
    clearLS();
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
