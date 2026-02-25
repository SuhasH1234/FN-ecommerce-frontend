import React, { useEffect, useState } from "react";
import LoginForm from "./LoginForm";
import { Alert, Snackbar } from "@mui/material";
import SignupForm from "./SignupForm";
import { useAppSelector } from "../../../Redux Toolkit/Store";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const [isLoginPage, setIsLoginPage] = useState(true);
  const { auth } = useAppSelector((store) => store);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const navigate = useNavigate();

  const handleCloseSnackbar = () => setSnackbarOpen(false);

  useEffect(() => {
    if (auth.otpSent || auth.error) {
      setSnackbarOpen(true);
    }
  }, [auth.otpSent, auth.error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-200 px-4">

      {/* Floating Card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-green-100 overflow-hidden relative">

        {/* Top Accent */}
        <div className="h-2 bg-gradient-to-r from-green-500 via-emerald-500 to-green-400" />

        {/* Header Section */}
        <div className="px-8 pt-8 pb-4 text-center">
          <h1 className="text-3xl font-bold text-green-700">
            {isLoginPage ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            {isLoginPage
              ? "Login to continue to your dashboard"
              : "Join us and get started"}
          </p>
        </div>

        {/* Form Section */}
        <div className="px-8 pb-6">
          {isLoginPage ? <LoginForm /> : <SignupForm />}

          {/* Toggle Login/Signup */}
          <div className="flex items-center justify-center gap-2 mt-6 text-sm">
            <p className="text-gray-600">
              {isLoginPage
                ? "Don't have an account?"
                : "Already have an account?"}
            </p>
            <button
              onClick={() => setIsLoginPage(!isLoginPage)}
              className="text-green-600 font-semibold hover:text-green-700 transition"
            >
              {isLoginPage ? "Create Account" : "Login"}
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="mx-3 text-xs text-gray-400">OR</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          {/* Admin Login Button */}
          <button
            onClick={() => navigate("/admin-login")}
            className="w-full py-3 rounded-xl border border-green-600 text-green-700 font-semibold hover:bg-green-50 transition duration-300"
          >
            Admin Login
          </button>
        </div>
      </div>

      {/* Snackbar */}
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={auth.error ? "error" : "success"}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {auth.error ? auth.error : "OTP sent to your email!"}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Auth;