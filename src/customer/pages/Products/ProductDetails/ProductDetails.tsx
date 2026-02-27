import React, { useEffect, useState } from "react";
import StarIcon from "@mui/icons-material/Star";
import { teal } from "@mui/material/colors";
import {
  Box,
  Button,
  Divider,
  FormControl,
  MenuItem,
  Modal,
  Select,
} from "@mui/material";
import ShieldIcon from "@mui/icons-material/Shield";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import SmilarProduct from "../SimilarProduct/SmilarProduct";
import ZoomableImage from "./ZoomableImage";
import { useAppDispatch, useAppSelector } from "../../../../Redux Toolkit/Store";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchProductById,
  getAllProducts,
} from "../../../../Redux Toolkit/Customer/ProductSlice";
import { addItemToCart } from "../../../../Redux Toolkit/Customer/CartSlice";
import ProductReviewCard from "../../Review/ProductReviewCard";
import RatingCard from "../../Review/RatingCard";
import { fetchReviewsByProductId } from "../../../../Redux Toolkit/Customer/ReviewSlice";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "auto",
  height: "100%",
  boxShadow: 24,
  outline: "none",
};

const ProductDetails = () => {
  const [open, setOpen] = useState(false);
  const dispatch = useAppDispatch();
  const { products, review } = useAppSelector((store) => store);
  const navigate = useNavigate();
  const { productId, categoryId } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(Number(productId)));
      dispatch(
        fetchReviewsByProductId({ productId: Number(productId) })
      );
    }
  }, [productId]);

  useEffect(() => {
    if (products.product?.sizes) {
      setSelectedSize(products.product.sizes.split(",")[0].trim());
    }
    if (products.product?.category?.categoryId) {
      dispatch(getAllProducts({ category: products.product.category.categoryId }));
    }
  }, [products.product]);

  const handleAddCart = () => {
    dispatch(
      addItemToCart({
        jwt: localStorage.getItem("jwt"),
        request: {
          productId: Number(productId),
          size: selectedSize,
          quantity,
        },
      })
    );
  };

  return (
    <div className="px-5 lg:px-20 pt-10 bg-gray-50 min-h-screen">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* LEFT - IMAGES */}
        <section className="flex flex-col lg:flex-row gap-5">
          <div className="w-full lg:w-[15%] flex flex-wrap lg:flex-col gap-3">
            {products.product?.images.map((img, index) => (
              <img
                key={index}
                onClick={() => setSelectedImage(index)}
                className="lg:w-full w-[60px] cursor-pointer rounded-lg border"
                src={img}
                alt=""
              />
            ))}
          </div>

          <div className="w-full lg:w-[85%]">
            <img
              onClick={() => setOpen(true)}
              className="w-full rounded-xl cursor-zoom-in shadow-sm"
              src={products.product?.images[selectedImage]}
              alt=""
            />
          </div>

          <Modal open={open} onClose={() => setOpen(false)}>
            <Box sx={style}>
              <ZoomableImage
                src={products.product?.images[selectedImage]}
                alt=""
              />
            </Box>
          </Modal>
        </section>

        {/* RIGHT - DETAILS */}
        <section>
          <h1 className="font-bold text-xl text-gray-800">
            {products.product?.seller?.businessDetails.businessName}
          </h1>
          <p className="text-gray-500 font-medium mt-1">
            {products.product?.title}
          </p>

          {/* Price */}
          <div className="mt-6 flex items-center gap-4 text-lg">
            <span className="font-bold text-gray-900">
              ₹{products.product?.sellingPrice}
            </span>
            <span className="line-through text-gray-400">
              ₹{products.product?.mrpPrice}
            </span>
            <span className="text-green-600 font-semibold">
              {products.product?.discountPercent}% off
            </span>
          </div>

          {/* Features */}
          <div className="mt-8 space-y-3 text-sm text-gray-700">
            <div className="flex items-center gap-3">
              <ShieldIcon sx={{ color: teal[500] }} />
              Authentic & Quality Assured
            </div>
            <div className="flex items-center gap-3">
              <WorkspacePremiumIcon sx={{ color: teal[500] }} />
              100% money back guarantee
            </div>
            <div className="flex items-center gap-3">
              <LocalShippingIcon sx={{ color: teal[500] }} />
              Free Shipping & Returns
            </div>
          </div>

          {/* Size Selection */}
          <div className="mt-8">
            <p className="font-medium mb-2">Select Size</p>
            <FormControl fullWidth size="small">
              <Select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
              >
                {products.product?.sizes.split(",").map((size: string) => (
                  <MenuItem key={size} value={size.trim()}>
                    {size.trim()}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>

          {/* Quantity */}
          <div className="mt-8">
            <p className="font-medium mb-2">Quantity</p>
            <div className="flex items-center gap-4">
              <Button
                disabled={quantity === 1}
                onClick={() => setQuantity(quantity - 1)}
                variant="outlined"
              >
                <RemoveIcon />
              </Button>
              <span className="text-lg font-semibold">{quantity}</span>
              <Button
                onClick={() => setQuantity(quantity + 1)}
                variant="outlined"
              >
                <AddIcon />
              </Button>
            </div>
          </div>

          {/* Add to Cart */}
          <div className="mt-10">
            <Button
              onClick={handleAddCart}
              variant="contained"
              fullWidth
              startIcon={<AddShoppingCartIcon />}
              sx={{ py: "14px" }}
            >
              Add To Bag
            </Button>
          </div>

          <div className="mt-6 text-gray-600 text-sm">
            {products.product?.description}
          </div>
        </section>
      </div>

      {/* REVIEW SECTION */}
      <div className="mt-20 bg-white rounded-2xl shadow-sm border border-gray-200 p-8">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Reviews & Ratings</h2>
          <Button
            variant="outlined"
            onClick={() => navigate(`/reviews/${productId}`)}
          >
            View All ({review.reviews.length})
          </Button>
        </div>

        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <RatingCard totalReview={review.reviews.length} />
        </div>

        {review.reviews.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No reviews yet
          </div>
        ) : (
          <div className="space-y-6">
            {review.reviews.slice(0, 3).map((item, i) => (
              <div
                key={i}
                className="border border-gray-100 rounded-xl p-5 shadow-sm"
              >
                <ProductReviewCard item={item} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Similar Products */}
      <section className="mt-20">
        <h2 className="text-xl font-bold">Similar Products</h2>
        <div className="pt-6">
          <SmilarProduct />
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;