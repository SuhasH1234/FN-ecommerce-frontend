import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../../Redux Toolkit/Store";
import { fetchRecentlyAddedProducts } from "../../../../Redux Toolkit/Customer/RecentlyAddedSlice";
import { CircularProgress } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import type { Product } from "../../../../types/productTypes";

interface ProductRowProps {
    title: string;
    products: Product[];
    categoryId: string;
}

const ProductCard = ({ product }: { product: Product }) => {
    const navigate = useNavigate();
    return (
        <div
            onClick={() => navigate(`/product-details/${product.id}`)}
            className="cursor-pointer min-w-[160px] max-w-[180px] flex-shrink-0 group"
        >
            <div className="overflow-hidden rounded-lg h-[200px] bg-gray-50">
                <img
                    src={product.images?.[0] ?? ""}
                    alt={product.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
            </div>
            <div className="pt-2 space-y-1">
                <p className="text-sm font-medium text-gray-800 truncate">{product.title}</p>
                <div className="flex items-center gap-2 text-sm">
                    <span className="font-semibold text-gray-900">₹{product.sellingPrice}</span>
                    <span className="line-through text-gray-400 text-xs">₹{product.mrpPrice}</span>
                    <span className="text-green-600 font-semibold text-xs">
                        {product.discountPercent}% off
                    </span>
                </div>
            </div>
        </div>
    );
};

const ProductRow = ({ title, products, categoryId }: ProductRowProps) => {
    const navigate = useNavigate();
    if (!products || products.length === 0) return null;

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
                <h2 className="text-xl font-bold text-gray-800">{title}</h2>
                <button
                    onClick={() => navigate(`/products/${categoryId}`)}
                    className="flex items-center gap-1 text-green-600 font-semibold text-sm hover:underline transition"
                >
                    See all <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </button>
            </div>
            <div className="flex gap-5 overflow-x-auto pb-3 scrollbar-hide">
                {products.slice(0, 8).map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

const RecentlyAdded = () => {
    const dispatch = useAppDispatch();
    const { recentlyAdded } = useAppSelector((store) => store);

    useEffect(() => {
        dispatch(fetchRecentlyAddedProducts());
    }, [dispatch]);

    if (recentlyAdded.loading) {
        return (
            <div className="flex justify-center py-10">
                <CircularProgress sx={{ color: "#16a34a" }} />
            </div>
        );
    }

    const hasAny =
        recentlyAdded.men.length > 0 ||
        recentlyAdded.women.length > 0 ||
        recentlyAdded.furniture.length > 0;

    if (!hasAny) return null;

    return (
        <section className="px-5 lg:px-20 py-10 bg-gray-50 space-y-10">
            <h1
                className="
          text-center
          text-2xl lg:text-5xl
          font-extrabold
          bg-gradient-to-r
          from-green-600 via-emerald-600 to-teal-600
          bg-clip-text
          text-transparent
          pb-4
          tracking-wide
        "
            >
                Recently Added Products
            </h1>

            <ProductRow
                title="Men's Collection"
                products={recentlyAdded.men}
                categoryId="men"
            />
            <ProductRow
                title="Women's Collection"
                products={recentlyAdded.women}
                categoryId="women"
            />
            <ProductRow
                title="Home & Furniture"
                products={recentlyAdded.furniture}
                categoryId="furniture"
            />
        </section>
    );
};

export default RecentlyAdded;
