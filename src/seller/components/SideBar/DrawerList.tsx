import * as React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Typography } from "@mui/material";
import {
  Dashboard,
  ShoppingBag,
  Inventory,
  Add,
  AccountBalanceWallet,
  Receipt,
  AccountBox,
  Logout,
} from "@mui/icons-material";
import { useAppDispatch } from "../../../Redux Toolkit/Store";
import { performLogout } from "../../../Redux Toolkit/Customer/AuthSlice";

interface DrawerListProps {
  toggleDrawer?: any;
}

const SellerDrawerList = ({ toggleDrawer }: DrawerListProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();

  const menu = [
    { name: "Dashboard", path: "/seller", icon: <Dashboard /> },
    { name: "Orders", path: "/seller/orders", icon: <ShoppingBag /> },
    { name: "Products", path: "/seller/products", icon: <Inventory /> },
    { name: "Add Product", path: "/seller/add-product", icon: <Add /> },
    // {
    //   name: "Payment",
    //   path: "/seller/payment",
    //   icon: <AccountBalanceWallet />,
    // },
    { name: "Transaction", path: "/seller/transaction", icon: <Receipt /> },
  ];

  const menu2 = [
    { name: "Account", path: "/seller/account", icon: <AccountBox /> },
    { name: "Logout", path: "/", icon: <Logout /> },
  ];

  const renderMenuItem = (item: any) => {
    const isActive = location.pathname === item.path;

    return (
      <div
        key={item.name}
        onClick={() => {
          if (item.name === "Logout") {
            dispatch(performLogout());
          } else {
            navigate(item.path);
          }
          if (toggleDrawer) toggleDrawer(false)();
        }}
        className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200
          ${isActive
            ? "bg-green-600 text-white shadow-md"
            : "text-gray-700 hover:bg-green-100"
          }`}
      >
        <div className={`${isActive ? "text-white" : "text-green-600"}`}>
          {item.icon}
        </div>

        <Typography variant="subtitle1" className="font-semibold tracking-wide">
          {item.name}
        </Typography>
      </div>
    );
  };

  return (
    <div className="w-72 h-full bg-green-50 border-r border-green-100 flex flex-col">
      {/* Main Menu */}
      <div className="flex-1 px-3 py-4 space-y-2">
        {menu.map(renderMenuItem)}
      </div>

      {/* Bottom Menu */}
      <div className="px-3 py-4 border-t border-green-100 space-y-2">
        {menu2.map(renderMenuItem)}
      </div>
    </div>
  );
};

export default SellerDrawerList;
