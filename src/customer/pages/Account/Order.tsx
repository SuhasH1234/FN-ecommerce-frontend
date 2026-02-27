import React, { useEffect, useMemo } from "react";
import OrderItemCard from "./OrderItemCard";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { fetchUserOrderHistory } from "../../../Redux Toolkit/Customer/OrderSlice";
import { Button } from "@mui/material";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { useNavigate } from "react-router-dom";

const Order = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { auth, orders } = useAppSelector((store) => store);

  useEffect(() => {
    dispatch(fetchUserOrderHistory(localStorage.getItem("jwt") || ""));
  }, [auth.jwt, dispatch]);

  // 🔥 Sort orders newest → oldest
  const sortedOrderItems = useMemo(() => {
    if (!orders?.orders) return [];

    return orders.orders
      .slice()
      .sort(
        (a: any, b: any) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .flatMap((order: any) =>
        order.orderItems.map((item: any) => ({
          ...item,
          parentOrder: order,
        })),
      );
  }, [orders.orders]);

  return (
    <div className="text-sm min-h-screen">
      {/* HEADER */}
      <div className="pb-6">
        <h1 className="font-semibold text-lg">All Orders</h1>
      </div>

      {/* IF NO ORDERS */}
      {sortedOrderItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4 bg-white rounded-xl shadow-sm border border-gray-100">
          <ShoppingBagIcon sx={{ fontSize: 60 }} className="text-gray-300" />

          <h2 className="text-lg font-semibold text-gray-700">No Orders Yet</h2>

          <p className="text-gray-500 text-sm max-w-sm">
            Looks like you haven't placed any orders yet. Start shopping and
            grab your favorite products today!
          </p>

          <Button
            variant="contained"
            onClick={() => navigate("/")}
            sx={{ mt: 2, px: 4, py: 1.2 }}
          >
            Shop Now
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedOrderItems.map((item: any) => (
            <OrderItemCard key={item.id} item={item} order={item.parentOrder} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Order;
