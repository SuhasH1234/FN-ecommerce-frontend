// UpdateDealForm.tsx

import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
    Alert,
    Button,
    CircularProgress,
    Snackbar,
    TextField,
    Typography,
} from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { updateDeal, getAllDeals } from "../../../Redux Toolkit/Admin/DealSlice";

const validationSchema = Yup.object({
    discount: Yup.number()
        .required("Discount is required")
        .min(0, "Discount must be a positive number")
        .max(100, "Discount cannot exceed 100"),
});

const initialValues = {
    discount: 0,
    category: "",
};

const UpdateDealForm = ({ id }: { id: number }) => {
    const { deal } = useAppSelector((store) => store);
    const dispatch = useAppDispatch();
    const [snackbarOpen, setSnackbarOpen] = useState(false);

    useEffect(() => {
        if (deal.dealUpdated) {
            setSnackbarOpen(true);
            dispatch(getAllDeals());
        }
    }, [deal.dealUpdated]);

    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit: (values) => {
            dispatch(
                updateDeal({
                    id,
                    deal: {
                        discount: values.discount,
                    },
                })
            );
        },
    });

    return (
        <form className="space-y-4" onSubmit={formik.handleSubmit}>
            <Typography align="center" variant="h4" gutterBottom>
                Update Deal
            </Typography>

            <TextField
                fullWidth
                id="discount"
                name="discount"
                label="Discount (%)"
                type="number"
                value={formik.values.discount}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.discount && Boolean(formik.errors.discount)}
                helperText={formik.touched.discount && formik.errors.discount}
                inputProps={{ min: 0, max: 100 }}
            />

            {deal.error && <Alert severity="error">{deal.error}</Alert>}

            <Button
                sx={{ py: ".8rem" }}
                color="primary"
                variant="contained"
                fullWidth
                type="submit"
                disabled={deal.loading}
            >
                {deal.loading ? (
                    <CircularProgress size={24} sx={{ color: "white" }} />
                ) : (
                    "Update Deal"
                )}
            </Button>

            <Snackbar
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
                open={snackbarOpen}
                autoHideDuration={4000}
                onClose={() => setSnackbarOpen(false)}
            >
                <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
                    Deal updated successfully!
                </Alert>
            </Snackbar>
        </form>
    );
};

export default UpdateDealForm;
