import {
  Alert,
  Box,
  Button,
  CircularProgress,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { createDeal, getAllDeals } from "../../../Redux Toolkit/Admin/DealSlice";

const CreateDealForm = () => {
  const { homePage, deal } = useAppSelector((store) => store);
  const dispatch = useAppDispatch();
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  // Auto-refresh deals list and show snackbar when deal is created
  useEffect(() => {
    if (deal.dealCreated) {
      setSnackbarOpen(true);
      dispatch(getAllDeals());
      formik.resetForm();
    }
  }, [deal.dealCreated]);

  const formik = useFormik({
    initialValues: {
      discount: 0,
      category: "",
    },
    onSubmit: (values) => {
      dispatch(
        createDeal({
          discount: values.discount,
          category: { id: values.category },
        })
      );
    },
  });

  return (
    <Box
      component="form"
      onSubmit={formik.handleSubmit}
      sx={{ maxWidth: 500, margin: "auto", padding: 3 }}
      className="space-y-6"
    >
      <Typography className="text-center" variant="h4" gutterBottom>
        Create Deal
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

      <FormControl
        fullWidth
        error={formik.touched.category && Boolean(formik.errors.category)}
        required
      >
        <InputLabel id="category-label">Category</InputLabel>
        <Select
          labelId="category-label"
          id="category"
          name="category"
          value={formik.values.category}
          onChange={formik.handleChange}
          label="Category"
        >
          {homePage.homePageData?.dealCategories?.map((item) => (
            <MenuItem key={item.id} value={item.id}>
              {item.categoryId}
            </MenuItem>
          ))}
        </Select>
        {formik.touched.category && formik.errors.category && (
          <FormHelperText>{formik.errors.category}</FormHelperText>
        )}
      </FormControl>

      {deal.error && (
        <Alert severity="error">{deal.error}</Alert>
      )}

      <Button
        color="primary"
        variant="contained"
        fullWidth
        type="submit"
        sx={{ py: ".9rem" }}
        disabled={deal.loading}
      >
        {deal.loading ? (
          <CircularProgress size={24} sx={{ color: "white" }} />
        ) : (
          "Submit"
        )}
      </Button>

      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
          Deal created successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default CreateDealForm;