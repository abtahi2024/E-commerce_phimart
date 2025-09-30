import React, { useEffect, useState } from "react";
import apiClient from "../services/api-client";

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const getToken = () => {
    const token = localStorage.getItem("authTokens");
    return token ? JSON.parse(token) : null;
  };

  const [authTokens, setAuthTokens] = useState(getToken());

  useEffect(() => {
    if (authTokens) fetchUserProfile();
  }, [authTokens]);

  const handleAPIError = (
    error,
    defaultMessage = "Something Went Wrong! Try Again"
  ) => {
    console.log(error);

    if (error.response && error.response.data) {
      const errorMessage = Object.values(error.response.data).flat().join("\n");
      setErrorMsg(errorMessage);
      return { success: false, message: errorMessage };
    }
    setErrorMsg(defaultMessage);
    return {
      success: false,
      message: defaultMessage,
    };
  };

  // Fetch user Profile
  const fetchUserProfile = async () => {
    try {
      const response = await apiClient.get("/auth/users/me", {
        headers: { Authorization: `JWT ${authTokens?.access}` },
      });
      setUser(response.data);
    } catch (error) {
      console.log("Error", error);
    }
  };
  // Login User
  const loginUser = async (useData) => {
    setErrorMsg("");
    try {
      const response = await apiClient.post("/auth/jwt/create", useData);
      setAuthTokens(response.data);
      localStorage.setItem("authTokens", JSON.stringify(response.data));
      await fetchUserProfile(); // after login
    } catch (error) {
      setErrorMsg("login error", error.response.data?.detail);
    }
  };

  // register user
  const registerUser = async (userData) => {
    setErrorMsg("");
    try {
      await apiClient.post("/auth/users/", userData);
      return {
        success: true,
        message:
          "Registration successfull.Check your email to activate your account. Redirecting...",
      };
    } catch (error) {
      return handleAPIError(error, "Register Failed!");
    }
  };

  // update profile
  const updateUserProfile = async (data) => {
    setErrorMsg("");
    try {
      await apiClient.put("/auth/users/me/", data, {
        headers: {
          Authorization: `JWT ${authTokens?.access}`,
        },
      });
    } catch (error) {
      return handleAPIError(error);
    }
  };

  // Password Change
  const changePassword = async (data) => {
    setErrorMsg("");
    try {
      await apiClient.post("/auth/users/set_password", data, {
        headers: { Authorization: `JWT ${authTokens?.access}` },
      });
      alert("changed");
    } catch (error) {
      return handleAPIError(error);
    }
  };
  // Logout User
  const logoutUser = () => {
    setAuthTokens(null);
    setUser(null);
    localStorage.removeItem("authTokens");
  };

  // ForgotPassword
  const forgotPassword = async (data) => {
    setErrorMsg("");
    try {
      apiClient.post("auth/users/reset_password", data, {
        headers: { Authorization: `JWT ${authTokens?.access}` },
      });
    } catch (error) {
      handleAPIError(error, "Failed to send reset email!");
    }
  };

  const resetPasswordChange = async ({ uid, token, new_password }) => {
    setErrorMsg("");
    try {
      await apiClient.post("/auth/users/reset_passrword_confirm/", {
        uid,
        token,
        new_password,
      });
      return {
        success: true,
        message: "Password has been reset successfully!",
      };
    } catch (error) {
      return handleAPIError(error, "Failed to reset password");
    }
  };

  // resendActivationEmail
  const resandActivationEmail = async (email) => {
    try {
      await apiClient.post("/auth/users/resend_activation/", { email });
      return {
        success: true,
        message: "Activation email resent successfully!",
      };
    } catch (error) {
      return handleAPIError(error);
    }
  };

  return {
    user,
    errorMsg,
    loginUser,
    registerUser,
    logoutUser,
    updateUserProfile,
    changePassword,
    forgotPassword,
    resetPasswordChange,
    resandActivationEmail
  };
};

export default useAuth;
