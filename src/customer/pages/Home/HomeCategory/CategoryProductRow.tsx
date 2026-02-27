import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../../Redux Toolkit/Store";
import { getAllProducts } from "../../../../Redux Toolkit/Customer/ProductSlice";
import { CircularProgress } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import type { Product } from "../../../../types/productTypes";

interface CategoryProductRowProps {
    title: string;
    categoryId: string;
}

const ProductCard = ({ product }: { product: Product }) => {
    const navigate = useNavigate();
    return (
        <div
            onClick={() => navigate(`/product-details/${product.id}`)}
            className="cursor-pointer min-w-[160px] max-w-[180px] flex-shrink-0 group"
        >
            <div className="overflow-hidden rounded-lg h-[200px] bg-white border border-gray-100 shadow-sm">
                <img
                    src={product.images?.[0] ?? "https://via.placeholder.com/200x300?text=No+Image"}
                    alt={product.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
            </div>
            <div className="pt-3 px-1 space-y-1">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-tighter">{product.brand || 'Fushion Nest'}</p>
                <p className="text-sm font-medium text-gray-800 truncate leading-tight">{product.title}</p>
                <div className="flex items-center gap-2 text-sm mt-1">
                    <span className="font-bold text-gray-900">₹{product.sellingPrice}</span>
                    <span className="line-through text-gray-400 text-[10px]">₹{product.mrpPrice}</span>
                    <span className="text-green-600 font-bold text-[10px]">
                        {product.discountPercent}% OFF
                    </span>
                </div>
            </div>
        </div>
    );
};

const CategoryProductRow = ({ title, categoryId }: CategoryProductRowProps) => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const action = await dispatch(getAllProducts({ category: categoryId, pageNumber: 0 }));
                if (getAllProducts.fulfilled.match(action)) {
                    setProducts(action.payload.content || []);
                }
            } catch (error) {
                console.error(`Failed to fetch products for category ${categoryId}:`, error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [dispatch, categoryId]);

    if (!loading && products.length === 0) return null;

    return (
        <div className="space-y-4 py-6 border-b border-gray-100 last:border-0">
            <div className="flex items-center justify-between px-2">
                <div>
                    <h3 className="text-lg font-bold text-gray-800">{title}</h3>
                </div>
                <button
                    onClick={() => navigate(`/products/${categoryId}`)}
                    className="flex items-center gap-1 text-green-600 font-bold text-sm hover:gap-2 transition-all duration-300 bg-green-50 px-3 py-1.5 rounded-full hover:bg-green-100"
                >
                    View All <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center py-10">
                    <CircularProgress size={24} sx={{ color: "#16a34a" }} />
                </div>
            ) : (
                <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide px-2">
                    {products.slice(0, 5).map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategoryProductRow;
