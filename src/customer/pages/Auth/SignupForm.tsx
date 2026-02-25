/* eslint-disable @typescript-eslint/no-explicit-any */
import { CircularProgress, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import OTPInput from "../../components/OtpFild/OTPInput";
import { useFormik } from "formik";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { useNavigate } from "react-router-dom";
import {
  sendLoginSignupOtp,
  signup,
} from "../../../Redux Toolkit/Customer/AuthSlice";

const SignupForm = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState<number>(30);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);

  const dispatch = useAppDispatch();
  const { auth } = useAppSelector((store) => store);

  const formik = useFormik({
    initialValues: { email: "", name: "", otp: "" },
    onSubmit: (values: any) => {
      dispatch(
        signup({
          fullName: values.name,
          email: values.email,
          otp,
          navigate,
        })
      );
    },
  });

  const handleResendOTP = () => {
    dispatch(sendLoginSignupOtp({ email: formik.values.email }));
    setTimer(30);
    setIsTimerActive(true);
  };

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
    return () => clearInterval(interval);
  }, [isTimerActive]);

  return (
    <form className="space-y-5">

      <TextField
        fullWidth
        name="email"
        label="Email Address"
        value={formik.values.email}
        onChange={formik.handleChange}
      />

      {auth.otpSent && (
        <>
          <div className="space-y-3 bg-green-50 p-4 rounded-xl border border-green-200">
            <p className="text-sm text-green-700 font-medium">
              Enter the OTP sent to your email
            </p>

            <OTPInput length={6} onChange={setOtp} error={false} />

            <p className="text-xs text-gray-500">
              {isTimerActive ? (
                <span>Resend OTP in {timer}s</span>
              ) : (
                <span
                  onClick={handleResendOTP}
                  className="text-green-600 font-semibold cursor-pointer hover:text-green-700"
                >
                  Resend OTP
                </span>
              )}
            </p>
          </div>

          <TextField
            fullWidth
            name="name"
            label="Full Name"
            value={formik.values.name}
            onChange={formik.handleChange}
          />
        </>
      )}

      {!auth.otpSent ? (
        <button
          type="button"
          onClick={handleResendOTP}
          disabled={auth.loading}
          className="w-full py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition shadow-md"
        >
          {auth.loading ? <CircularProgress size={24} /> : "Send OTP"}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => formik.handleSubmit()}
          disabled={auth.loading}
          className="w-full py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition shadow-md"
        >
          {auth.loading ? <CircularProgress size={24} /> : "Signup"}
        </button>
      )}
    </form>
  );
};

export default SignupForm;