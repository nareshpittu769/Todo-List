import { createContext, useContext, useEffect, useState } from "react";
import { loginApi, logoutApi, registerApi } from "../api/authApi";
import http from "../../../services/httpClient";
import { clearAccessToken, setAccessToken } from "../../../utils/tokenStore";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function refreshSession() {
      try {
        const res = await http.post("/auth/refresh");
        setUser(res.data.user);
        setAccessToken(res.data.accessToken)
      } catch (error) {
        setUser(null)
        clearAccessToken()
      }
    }

    refreshSession();
    
  }, []);


  const login = async (formdata) => {
    setLoading(true);
    setError(null);

    try {
      const data = await loginApi(formdata);
      console.log(data,"from login api")

      setUser(data.user);
      setAccessToken(data.accessToken);

      return { success: true,message : "Login successfull." };
    } catch (error) {
      const message =
        error.response?.data?.message || "Invalid email or password";

      setError(message);

      return { success: false, message:"Invalid email or password" };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (formdata) => {
    setLoading(true);
    setError(null);

    try {
      const data = await registerApi(formdata);

      return {
        success: data.success,
        message: data.message,
      };
    } catch (error) {
      const message = error.response?.data?.message || "signup failed";
      setError(message);
      return { success: false, message: message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    setError(false);

    try {
      const data = await logoutApi();
      setUser(null);

      return {
        success: data.success,
        message: data.message,
      };
    } catch (error) {
      setError("Logout Failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        error
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
