import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../../../Redux Toolkit/Customer/ProductSlice";
import ProductReviewCard from "./ProductReviewCard";
import { fetchReviewsByProductId } from "../../../Redux Toolkit/Customer/ReviewSlice";
import RatingCard from "./RatingCard";

const Reviews = () => {
  const dispatch = useAppDispatch();
  const { products, review } = useAppSelector((store) => store);
  const { productId } = useParams();

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(Number(productId)));
      dispatch(
        fetchReviewsByProductId({ productId: Number(productId) })
      );
    }
  }, [productId]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 lg:px-20">

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* PRODUCT SUMMARY */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 space-y-4">
          <img
            className="w-full rounded-xl"
            src={products.product?.images[0]}
            alt=""
          />

          <div>
            <h2 className="font-bold text-lg">
              {products.product?.seller?.businessDetails.businessName}
            </h2>
            <p className="text-gray-600 mt-1">
              {products.product?.title}
            </p>

            <div className="flex items-center gap-3 mt-4 text-lg">
              <span className="font-semibold text-gray-900">
                ₹{products.product?.sellingPrice}
              </span>
              <span className="line-through text-gray-400">
                ₹{products.product?.mrpPrice}
              </span>
              <span className="text-green-600 font-semibold">
                {products.product?.discountPercent}% off
              </span>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200 p-8">

          <h2 className="text-xl font-bold mb-6">
            Reviews & Ratings
          </h2>

          <div className="bg-gray-50 rounded-xl p-6 mb-10">
            <RatingCard totalReview={review.reviews.length} />
          </div>

          {review.reviews.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              No reviews yet
            </div>
          ) : (
            <div className="space-y-6">
              {review.reviews.map((item, i) => (
                <div
                  key={i}
                  className="border border-gray-100 rounded-xl p-5 shadow-sm"
                >
                  <ProductReviewCard item={item} />
                </div>
              ))}
            </div>
          )}

        </section>
      </div>
    </div>
  );
};

export default Reviews;