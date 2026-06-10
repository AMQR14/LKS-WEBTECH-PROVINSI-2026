import { createContext, useContext, useEffect, useState } from "react";
import api from "../lib/api";

const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState({
    email: "",
    password: "",
    role: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      api
        .get("/auth/user")
        .then((res) => setUser(res.data))
        .catch(() => localStorage.removeItem("token"))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);


  async function login(email, password) {
    const res = await api.post("/auth/login", { email, password });
    const { access_token } = res.data;
    console.log(res.data)
    localStorage.setItem("token", access_token);
    console.log(localStorage.getItem('token'))

    const userRes = await api.get("/auth/user");
    setUser(userRes.data);

    return res.data;
  }

  async function logout() {
    try {
      await api.post("/auth/logout", {});
    } finally {
      setUser(null);
      localStorage.removeItem("token");
    }
  }

  console.log(user)

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
