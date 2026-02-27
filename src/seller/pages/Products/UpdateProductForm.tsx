import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import {
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  FormHelperText,
  Grid,
  CircularProgress,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CloseIcon from "@mui/icons-material/Close";
import { colors } from "../../../data/Filter/color";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { updateProduct } from "../../../Redux Toolkit/Seller/sellerProductSlice";
import { uploadToCloudinary } from "../../../util/uploadToCloudnary";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../../../Redux Toolkit/Customer/ProductSlice";
import type { Seller } from "../../../types/sellerTypes";

interface FormValues {
  title: string;
  description: string;
  mrpPrice: number;
  sellingPrice: number;
  quantity: number;
  color: string;
  images: string[];
  category: any;
  sizes: string;
  seller: Seller | undefined;
  createdAt: any;
  numRatings: number;
  in_stock: boolean;
}

const UpdateProductForm = () => {
  const dispatch = useAppDispatch();
  const { sellerProduct, products } = useAppSelector((store) => store);
  const { productId } = useParams();

  const [uploadImage, setUploadingImage] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarType, setSnackbarType] = useState<"success" | "error">("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");

  /* ================= FETCH PRODUCT ================= */

  useEffect(() => {
    dispatch(fetchProductById(Number(productId)));
  }, [productId]);

  /* ================= FORMIK ================= */

  const formik = useFormik<FormValues>({
    initialValues: {
      title: "",
      description: "",
      mrpPrice: 0,
      sellingPrice: 0,
      quantity: 0,
      color: "",
      images: [],
      category: null,
      sizes: "",
      seller: undefined,
      createdAt: null,
      numRatings: 0,
      in_stock: true,
    },
    onSubmit: async (values) => {
      try {
        const resultAction = await dispatch(
          updateProduct({
            productId: Number(productId),
            product: values,
          })
        );

        if (updateProduct.fulfilled.match(resultAction)) {
          setSnackbarType("success");
          setSnackbarMessage("Product updated successfully");
          setSnackbarOpen(true);
        } else {
          setSnackbarType("error");
          setSnackbarMessage("Failed to update product");
          setSnackbarOpen(true);
        }
      } catch (error) {
        setSnackbarType("error");
        setSnackbarMessage("Something went wrong");
        setSnackbarOpen(true);
      }
    },
  });

  /* ================= SET VALUES WHEN DATA LOADS ================= */

  useEffect(() => {
    if (products.product) {
      formik.setValues({
        title: products.product.title || "",
        description: products.product.description || "",
        mrpPrice: products.product.mrpPrice || 0,
        sellingPrice: products.product.sellingPrice || 0,
        quantity: products.product.quantity || 0,
        color: products.product.color || "",
        images: products.product.images || [],
        category: products.product.category,
        sizes: products.product.sizes || "",
        seller: products.product.seller,
        createdAt: products.product.createdAt,
        numRatings: products.product.numRatings || 0,
        in_stock: products.product.in_stock ?? true,
      });
    }
  }, [products.product]);

  /* ================= IMAGE HANDLING ================= */

  const handleImageChange = async (event: any) => {
    const file = event.target.files[0];
    setUploadingImage(true);
    const image = await uploadToCloudinary(file);
    formik.setFieldValue("images", [...formik.values.images, image]);
    setUploadingImage(false);
  };

  const handleRemoveImage = (index: number) => {
    const updatedImages = [...formik.values.images];
    updatedImages.splice(index, 1);
    formik.setFieldValue("images", updatedImages);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  /* ================= UI ================= */

  return (
    <div>
      <form onSubmit={formik.handleSubmit} className="space-y-4 p-4">
        <Grid container spacing={2}>
          {/* IMAGE SECTION */}
          <Grid item xs={12} className="flex flex-wrap gap-5">
            <input
              type="file"
              accept="image/*"
              id="fileInput"
              hidden
              onChange={handleImageChange}
            />

            <label htmlFor="fileInput" className="relative">
              <span className="w-24 h-24 cursor-pointer flex items-center justify-center p-3 border rounded-md border-gray-400">
                <AddPhotoAlternateIcon />
              </span>
              {uploadImage && (
                <div className="absolute inset-0 flex justify-center items-center">
                  <CircularProgress size={24} />
                </div>
              )}
            </label>

            <div className="flex gap-2 flex-wrap">
              {formik.values.images.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    className="w-24 h-24 object-cover"
                    src={image}
                    alt=""
                  />
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleRemoveImage(index)}
                    sx={{ position: "absolute", top: 0, right: 0 }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </div>
              ))}
            </div>
          </Grid>

          {/* TITLE */}
          <Grid item xs={12}>
            <TextField fullWidth label="Title" {...formik.getFieldProps("title")} />
          </Grid>

          {/* DESCRIPTION */}
          <Grid item xs={12}>
            <TextField
              multiline
              rows={4}
              fullWidth
              label="Description"
              {...formik.getFieldProps("description")}
            />
          </Grid>

          {/* PRICE */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type="number"
              label="MRP Price"
              {...formik.getFieldProps("mrpPrice")}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type="number"
              label="Selling Price"
              {...formik.getFieldProps("sellingPrice")}
            />
          </Grid>

          {/* COLOR */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Color</InputLabel>
              <Select {...formik.getFieldProps("color")} label="Color">
                {colors.map((color) => (
                  <MenuItem key={color.name} value={color.name}>
                    {color.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* SIZE */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Size</InputLabel>
              <Select {...formik.getFieldProps("sizes")} label="Size">
                <MenuItem value="FREE SIZE">FREE SIZE</MenuItem>
                <MenuItem value="S">S</MenuItem>
                <MenuItem value="M">M</MenuItem>
                <MenuItem value="L">L</MenuItem>
                <MenuItem value="XL">XL</MenuItem>
                <MenuItem value="XXL">XXL</MenuItem>
                <MenuItem value="XXXL">XXXL</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {/* SUBMIT */}
          <Grid item xs={12}>
            <Button
              fullWidth
              variant="contained"
              type="submit"
              disabled={sellerProduct.loading}
            >
              {sellerProduct.loading ? (
                <CircularProgress size={24} />
              ) : (
                "Update Product"
              )}
            </Button>
          </Grid>
        </Grid>
      </form>

      {/* SNACKBAR */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          severity={snackbarType}
          onClose={handleCloseSnackbar}
          variant="filled"
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default UpdateProductForm;