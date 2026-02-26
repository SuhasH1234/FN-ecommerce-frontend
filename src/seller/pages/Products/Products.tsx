import React from "react";
import { useNavigate } from "react-router-dom";
import ProductTable from "./ProductTable";

const Products = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Products
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage all your listed products
          </p>
        </div>

        {/* Add Product Button */}
        <button
          onClick={() => navigate("/seller/add-product")}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl shadow-sm transition-all duration-200 text-sm sm:text-base"
        >
          + Add Product
        </button>
      </div>

      {/* Products Table Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 overflow-x-auto">
        <ProductTable />
      </div>
    </div>
  );
};

export default Products;