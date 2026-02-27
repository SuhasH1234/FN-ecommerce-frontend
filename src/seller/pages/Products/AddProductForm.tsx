import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import {
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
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

const ProductForm = () => {
  const [uploadImage, setUploadingImage] = useState(false);
  const dispatch = useAppDispatch();
  const { sellerProduct } = useAppSelector((store) => store);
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
    onSubmit: (values) => {
      dispatch(
        createProduct({ request: values, jwt: localStorage.getItem("jwt") })
      );
    },
  });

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

  const childCategory = (category: any, parentCategoryId: any) => {
    return category.filter(
      (child: any) => child.parentCategoryId == parentCategoryId
    );
  };

  useEffect(() => {
    if (sellerProduct.productCreated) {
      setOpenSnackbar(true);
      formik.resetForm();
    } else if (sellerProduct.error) {
      setOpenSnackbar(true);
    }
  }, [sellerProduct.productCreated, sellerProduct.error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-10 px-4 sm:px-6 lg:px-16">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 p-8">

        {/* HEADER */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-800">
            Add New Product
          </h2>
          <p className="text-gray-500 mt-2">
            Create and publish your product in just a few steps
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-10">
          <Grid container spacing={4}>

            {/* IMAGE SECTION */}
            <Grid item xs={12}>
              <div className="bg-gray-50 border border-dashed border-gray-300 rounded-2xl p-6">
                <p className="text-sm font-semibold text-gray-600 mb-4">
                  Product Images
                </p>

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
                    className="relative w-32 h-32 border-2 border-dashed border-gray-400 rounded-xl flex items-center justify-center cursor-pointer hover:border-green-500 transition bg-white"
                  >
                    <AddPhotoAlternateIcon className="text-gray-500 text-3xl" />
                    {uploadImage && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-xl">
                        <CircularProgress size={28} />
                      </div>
                    )}
                  </label>

                  {formik.values.images.map((image: any, index: number) => (
                    <div key={index} className="relative group">
                      <img
                        className="w-32 h-32 object-cover rounded-xl border shadow-sm"
                        src={image}
                        alt=""
                      />
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveImage(index)}
                        className="!absolute !top-2 !right-2 !bg-red-500 hover:!bg-red-600"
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
                label="Product Title"
                {...formik.getFieldProps("title")}
              />
            </Grid>

            {/* DESCRIPTION */}
            <Grid item xs={12}>
              <TextField
                multiline
                rows={4}
                fullWidth
                label="Product Description"
                {...formik.getFieldProps("description")}
              />
            </Grid>

            {/* PRICING SECTION */}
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
                label="Stock Quantity"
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

            {/* CATEGORY SECTION */}
            <Grid item xs={12} sm={6} lg={4}>
              <FormControl fullWidth>
                <InputLabel>Main Category</InputLabel>
                <Select {...formik.getFieldProps("category")}>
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
                <Select {...formik.getFieldProps("category2")}>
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
                <Select {...formik.getFieldProps("category3")}>
                  {formik.values.category2 &&
                    childCategory(
                      categoryThree[formik.values.category],
                      formik.values.category2
                    )?.map((item: any) => (
                      <MenuItem key={item.categoryId} value={item.categoryId}>
                        {item.name}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Grid>

            {/* SIZE SECTION */}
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

            {/* SUBMIT BUTTON */}
            <Grid item xs={12}>
              <button
                type="submit"
                disabled={sellerProduct.loading}
                className="w-full py-2 px-5 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold text-lg shadow-lg transition disabled:opacity-60"
              >
                {sellerProduct.loading ? (
                  <CircularProgress size={24} className="text-white" />
                ) : (
                  "Publish Product"
                )}
              </button>
            </Grid>

          </Grid>
        </form>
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