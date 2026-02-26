import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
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
import { mainCategory } from "../../../data/category/mainCategory";
import { menLevelTwo } from "../../../data/category/level two/menLevelTwo";
import { womenLevelTwo } from "../../../data/category/level two/womenLevelTwo";
import { menLevelThree } from "../../../data/category/level three/menLevelThree";
import { womenLevelThree } from "../../../data/category/level three/womenLevelThree";
import { colors } from "../../../data/Filter/color";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { createProduct } from "../../../Redux Toolkit/Seller/sellerProductSlice";
import { uploadToCloudinary } from "../../../util/uploadToCloudnary";
import { electronicsLevelThree } from "../../../data/category/level three/electronicsLevelThree";
import { electronicsLevelTwo } from "../../../data/category/level two/electronicsLavelTwo";
import { furnitureLevelTwo } from "../../../data/category/level two/furnitureLevleTwo";
import { furnitureLevelThree } from "../../../data/category/level three/furnitureLevelThree";

const categoryTwo: { [key: string]: any[] } = {
  men: menLevelTwo,
  women: womenLevelTwo,
  kids: [],
  home_furniture: furnitureLevelTwo,
  beauty: [],
  electronics: electronicsLevelTwo,
};

const categoryThree: { [key: string]: any[] } = {
  men: menLevelThree,
  women: womenLevelThree,
  kids: [],
  home_furniture: furnitureLevelThree,
  beauty: [],
  electronics: electronicsLevelThree,
};

const validationSchema = Yup.object({
  title: Yup.string()
    .min(5, "Title should be at least 5 characters long")
    .required("Title is required"),
  description: Yup.string()
    .min(10, "Description should be at least 10 characters long")
    .required("Description is required"),
  price: Yup.number()
    .positive("Price should be greater than zero")
    .required("Price is required"),
  discountedPrice: Yup.number()
    .positive("Discounted Price should be greater than zero")
    .required("Discounted Price is required"),
  discountPercent: Yup.number()
    .positive("Discount Percent should be greater than zero")
    .required("Discount Percent is required"),
  quantity: Yup.number()
    .positive("Quantity should be greater than zero")
    .required("Quantity is required"),
  color: Yup.string().required("Color is required"),
  category: Yup.string().required("Category is required"),
  sizes: Yup.string().required("Sizes are required"),
});

const ProductForm = () => {
  const [uploadImage, setUploadingImage] = useState(false);
  const dispatch = useAppDispatch();
  const { sellers, sellerProduct } = useAppSelector((store) => store);

  const [snackbarOpen, setOpenSnackbar] = useState(false);

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      mrpPrice: "",
      sellingPrice: "",
      quantity: "",
      color: "",
      images: [],
      category: "",
      category2: "",
      category3: "",
      sizes: "",
    },
    // validationSchema: validationSchema,
    onSubmit: (values) => {
      dispatch(
        createProduct({ request: values, jwt: localStorage.getItem("jwt") }),
      );
      console.log(values);
    },
  });

  const handleImageChange = async (event: any) => {
    const file = event.target.files[0];
    setUploadingImage(true);
    const image = await uploadToCloudinary(file);
    // const image = URL.createObjectURL(file);
    formik.setFieldValue("images", [...formik.values.images, image]);
    setUploadingImage(false);
  };

  const handleRemoveImage = (index: number) => {
    const updatedImages = [...formik.values.images];
    updatedImages.splice(index, 1);
    formik.setFieldValue("images", updatedImages);
  };

  const childCategory = (category: any, parentCategoryId: any) => {
    return category.filter((child: any) => {
      // console.log("Category", parentCategoryId, child)
      return child.parentCategoryId == parentCategoryId;
    });
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  useEffect(() => {
    if (sellerProduct.productCreated || sellerProduct.error) {
      setOpenSnackbar(true);
    }
  }, [sellerProduct.productCreated, sellerProduct.error]);

  return (
    <div className="w-full min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Add New Product
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Fill in the details carefully before publishing
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-6">
          <Grid container spacing={3}>
            {/* IMAGE SECTION */}
            <Grid item xs={12}>
              <div className="flex flex-wrap gap-4 items-center">
                <input
                  type="file"
                  accept="image/*"
                  id="fileInput"
                  hidden
                  onChange={handleImageChange}
                />

                <label
                  htmlFor="fileInput"
                  className="relative w-28 h-28 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center cursor-pointer hover:border-green-500 transition"
                >
                  <AddPhotoAlternateIcon className="text-gray-500" />
                  {uploadImage && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/70 rounded-xl">
                      <CircularProgress size={30} />
                    </div>
                  )}
                </label>

                <div className="flex flex-wrap gap-3">
                  {formik.values.images.map((image, index) => (
                    <div key={index} className="relative">
                      <img
                        className="w-28 h-28 object-cover rounded-xl border"
                        src={image}
                        alt=""
                      />
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveImage(index)}
                        className="!absolute !top-1 !right-1 !bg-red-500 hover:!bg-red-600"
                      >
                        <CloseIcon className="!text-white !text-sm" />
                      </IconButton>
                    </div>
                  ))}
                </div>
              </div>
            </Grid>

            {/* TITLE */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Title"
                {...formik.getFieldProps("title")}
              />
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

            {/* PRICING */}
            <Grid item xs={12} sm={6} lg={3}>
              <TextField
                fullWidth
                type="number"
                label="MRP Price"
                {...formik.getFieldProps("mrpPrice")}
              />
            </Grid>

            <Grid item xs={12} sm={6} lg={3}>
              <TextField
                fullWidth
                type="number"
                label="Selling Price"
                {...formik.getFieldProps("sellingPrice")}
              />
            </Grid>

            <Grid item xs={12} sm={6} lg={3}>
              <TextField
                fullWidth
                type="number"
                label="Quantity"
                {...formik.getFieldProps("quantity")}
              />
            </Grid>

            {/* COLOR */}
            <Grid item xs={12} sm={6} lg={3}>
              <FormControl fullWidth>
                <InputLabel>Color</InputLabel>
                <Select {...formik.getFieldProps("color")} label="Color">
                  {colors.map((color) => (
                    <MenuItem key={color.name} value={color.name}>
                      <div className="flex items-center gap-2">
                        <span
                          className="w-4 h-4 rounded-full border"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </div>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* CATEGORIES */}
            <Grid item xs={12} sm={6} lg={4}>
              <FormControl fullWidth>
                <InputLabel>Main Category</InputLabel>
                <Select
                  {...formik.getFieldProps("category")}
                  label="Main Category"
                >
                  {mainCategory.map((item) => (
                    <MenuItem key={item.categoryId} value={item.categoryId}>
                      {item.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} lg={4}>
              <FormControl fullWidth>
                <InputLabel>Second Category</InputLabel>
                <Select
                  {...formik.getFieldProps("category2")}
                  label="Second Category"
                >
                  {formik.values.category &&
                    categoryTwo[formik.values.category]?.map((item) => (
                      <MenuItem key={item.categoryId} value={item.categoryId}>
                        {item.name}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} lg={4}>
              <FormControl fullWidth>
                <InputLabel>Third Category</InputLabel>
                <Select
                  {...formik.getFieldProps("category3")}
                  label="Third Category"
                >
                  {formik.values.category2 &&
                    childCategory(
                      categoryThree[formik.values.category],
                      formik.values.category2,
                    )?.map((item) => (
                      <MenuItem key={item.categoryId} value={item.categoryId}>
                        {item.name}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Grid>

            {/* SUBMIT BUTTON */}
            <Grid item xs={12}>
              <button
                type="submit"
                disabled={sellerProduct.loading}
                className="w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold transition disabled:opacity-70"
              >
                {sellerProduct.loading ? (
                  <CircularProgress size={24} className="text-white" />
                ) : (
                  "Add Product"
                )}
              </button>
            </Grid>
          </Grid>
        </form>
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
          severity={sellerProduct.error ? "error" : "success"}
          variant="filled"
        >
          {sellerProduct.error
            ? sellerProduct.error
            : "Product created successfully"}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default ProductForm;
