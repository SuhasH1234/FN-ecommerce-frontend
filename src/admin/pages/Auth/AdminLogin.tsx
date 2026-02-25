/* eslint-disable @typescript-eslint/no-explicit-any */
import { CircularProgress, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { useNavigate } from "react-router-dom";
import {
  sendLoginSignupOtp,
  signin,
} from "../../../Redux Toolkit/Customer/AuthSlice";
import OTPInput from "../../../customer/components/OtpFild/OTPInput";

const AdminLoginForm = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState<number>(30);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);

  const dispatch = useAppDispatch();
  const { auth } = useAppSelector((store) => store);

  const formik = useFormik({
    initialValues: {
      email: "",
      otp: "",
    },
    onSubmit: (values: any) => {
      dispatch(signin({ email: values.email, otp, navigate }));
    },
  });

  const handleOtpChange = (value: any) => setOtp(value);

  const handleResendOTP = () => {
    dispatch(
      sendLoginSignupOtp({ email: "signing_" + formik.values.email })
    );
    setTimer(30);
    setIsTimerActive(true);
  };

  const handleSentOtp = () => handleResendOTP();
  const handleLogin = () => formik.handleSubmit();

  /* Timer */
  useEffect(() => {
    let interval: any;
    if (isTimerActive) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev === 1) {
            clearInterval(interval);
            setIsTimerActive(false);
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => interval && clearInterval(interval);
  }, [isTimerActive]);

  /* Reset on Success */
  useEffect(() => {
    if (auth.user && !auth.error) {
      setOtp("");
      setIsTimerActive(false);
      setTimer(30);
    }
  }, [auth.user, auth.error]);

  return (
    <div className="fixed inset-0 w-screen h-screen bg-gradient-to-br from-green-100 via-white to-green-200 flex items-center justify-center px-4">

      {/* Floating Card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-green-100 overflow-hidden relative">

        {/* Top Accent */}
        <div className="h-2 bg-gradient-to-r from-green-500 via-emerald-500 to-green-400" />

        {/* Header */}
        <div className="px-8 pt-8 pb-4 text-center">
          <h1 className="text-3xl font-bold text-green-700">
            Admin Login
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            Login to continue to your dashboard
          </p>
        </div>

        {/* Form Section */}
        <div className="px-8 pb-8">
          <form className="space-y-5">

            <TextField
              fullWidth
              name="email"
              label="Email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.email &&
                Boolean(formik.errors.email)
              }
              helperText={
                formik.touched.email
                  ? (formik.errors.email as string)
                  : undefined
              }
            />

            {auth.otpSent && (
              <div className="space-y-3 bg-green-50 p-4 rounded-xl border border-green-200 shadow-sm">
                <p className="text-sm text-green-700 font-medium">
                  Enter OTP sent to your email
                </p>

                <OTPInput
                  length={6}
                  onChange={handleOtpChange}
                  error={false}
                />

                <p className="text-xs text-gray-500">
                  {isTimerActive ? (
                    <span>Resend OTP in {timer}s</span>
                  ) : (
                    <span
                      onClick={handleResendOTP}
                      className="text-green-600 font-semibold cursor-pointer hover:text-green-700 transition"
                    >
                      Resend OTP
                    </span>
                  )}
                </p>
              </div>
            )}

            {!auth.otpSent ? (
              <button
                type="button"
                onClick={handleSentOtp}
                disabled={auth.loading}
                className="w-full py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition duration-300 shadow-md"
              >
                {auth.loading ? (
                  <CircularProgress size={24} sx={{ color: "white" }} />
                ) : (
                  "Send OTP"
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleLogin}
                disabled={auth.loading}
                className="w-full py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition duration-300 shadow-md"
              >
                {auth.loading ? (
                  <CircularProgress size={24} sx={{ color: "white" }} />
                ) : (
                  "Login"
                )}
              </button>
            )}
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => navigate("/login")}
              className="text-sm text-green-600 font-semibold hover:text-green-700 transition"
            >
              ← Back to CUstomer Login
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminLoginForm;