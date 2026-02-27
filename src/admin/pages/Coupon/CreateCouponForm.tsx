/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  TextField,
  Grid,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { createCoupon } from "../../../Redux Toolkit/Admin/AdminCouponSlice";

interface CouponFormValues {
  code: string;
  discountPercentage: number;
  validityStartDate: Dayjs | null;
  validityEndDate: Dayjs | null;
  minimumOrderValue: number;
}

const CouponForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const { adminCoupon } = useAppSelector((store) => store);
  const [snackbarOpen, setOpenSnackbar] = useState(false);

  const formik = useFormik<CouponFormValues>({
    initialValues: {
      code: "",
      discountPercentage: 0,
      validityStartDate: null,
      validityEndDate: null,
      minimumOrderValue: 0,
    },
    validationSchema: Yup.object({
      code: Yup.string()
        .required("Coupon code is required")
        .min(3)
        .max(20),
      discountPercentage: Yup.number()
        .required()
        .min(1)
        .max(100),
      validityStartDate: Yup.date()
        .nullable()
        .required("Start date is required"),
      validityEndDate: Yup.date()
        .nullable()
        .required("End date is required")
        .min(Yup.ref("validityStartDate")),
      minimumOrderValue: Yup.number()
        .required()
        .min(1),
    }),
    onSubmit: (values) => {
      const formattedValues = {
        ...values,
        validityStartDate: values.validityStartDate
          ? values.validityStartDate.toISOString()
          : null,
        validityEndDate: values.validityEndDate
          ? values.validityEndDate.toISOString()
          : null,
      };

      dispatch(
        createCoupon({
          coupon: formattedValues,
          jwt: localStorage.getItem("jwt") || "",
        })
      );
    },
  });

  useEffect(() => {
    if (adminCoupon.couponCreated || adminCoupon.error) {
      setOpenSnackbar(true);
    }
  }, [adminCoupon.couponCreated, adminCoupon.error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-10 px-4 sm:px-6 lg:px-16">
      
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 p-8">

        {/* HEADER */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-800">
            Create New Coupon
          </h2>
          <p className="text-gray-500 mt-2">
            Set up discount rules and promotional offers
          </p>
        </div>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <form onSubmit={formik.handleSubmit} className="space-y-8">
            <Grid container spacing={4}>

              {/* Coupon Code */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Coupon Code"
                  {...formik.getFieldProps("code")}
                  error={formik.touched.code && Boolean(formik.errors.code)}
                  helperText={formik.touched.code && formik.errors.code}
                />
              </Grid>

              {/* Discount */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Discount Percentage"
                  {...formik.getFieldProps("discountPercentage")}
                  error={
                    formik.touched.discountPercentage &&
                    Boolean(formik.errors.discountPercentage)
                  }
                  helperText={
                    formik.touched.discountPercentage &&
                    formik.errors.discountPercentage
                  }
                />
              </Grid>

              {/* Start Date */}
              <Grid item xs={12} sm={6}>
                <DatePicker
                  label="Validity Start Date"
                  value={formik.values.validityStartDate}
                  onChange={(date) =>
                    formik.setFieldValue("validityStartDate", date)
                  }
                  slotProps={{
                    textField: {
                      fullWidth: true,
                    },
                  }}
                />
              </Grid>

              {/* End Date */}
              <Grid item xs={12} sm={6}>
                <DatePicker
                  label="Validity End Date"
                  value={formik.values.validityEndDate}
                  onChange={(date) =>
                    formik.setFieldValue("validityEndDate", date)
                  }
                  slotProps={{
                    textField: {
                      fullWidth: true,
                    },
                  }}
                />
              </Grid>

              {/* Minimum Order */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type="number"
                  label="Minimum Order Value"
                  {...formik.getFieldProps("minimumOrderValue")}
                  error={
                    formik.touched.minimumOrderValue &&
                    Boolean(formik.errors.minimumOrderValue)
                  }
                  helperText={
                    formik.touched.minimumOrderValue &&
                    formik.errors.minimumOrderValue
                  }
                />
              </Grid>

              {/* Submit */}
              <Grid item xs={12}>
                <button
                  type="submit"
                  disabled={adminCoupon.loading}
                  className="w-full py-2 px-5 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold text-lg shadow-lg transition disabled:opacity-60"
                >
                  {adminCoupon.loading ? (
                    <CircularProgress size={24} className="text-white" />
                  ) : (
                    "Create Coupon"
                  )}
                </button>
              </Grid>

            </Grid>
          </form>
        </LocalizationProvider>
      </div>

      {/* SNACKBAR */}
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity={adminCoupon.error ? "error" : "success"}
          variant="filled"
        >
          {adminCoupon.error
            ? adminCoupon.error
            : "Coupon created successfully"}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default CouponForm;