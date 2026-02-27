import { Alert, Divider, Snackbar } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Order from "./Order";
import UserDetails from "./UserDetails";
import SavedCards from "./SavedCards";
import OrderDetails from "./OrderDetails";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { performLogout } from "../../../Redux Toolkit/Customer/AuthSlice";
import Addresses from "./Adresses";

const menu = [
  { name: "Orders", path: "/account/orders" },
  { name: "Profile", path: "/account/profile" },
  // { name: "Saved Cards", path: "/account/saved-card" },
  { name: "Addresses", path: "/account/addresses" },
  { name: "Logout", path: "/" },
];

const Profile = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { user, orders } = useAppSelector((store) => store);

  const [snackbarOpen, setOpenSnackbar] = useState(false);

  const handleLogout = () => {
    dispatch(performLogout());
    navigate("/");
  };

  const handleClick = (item: any) => {
    if (item.name === "Logout") {
      handleLogout();
    } else {
      navigate(item.path);
    }
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  useEffect(() => {
    if (user.profileUpdated || orders.orderCanceled || user.error) {
      setOpenSnackbar(true);
    }
  }, [user.profileUpdated, orders.orderCanceled, user.error]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-24">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
          {user.user?.fullName}
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Manage your account settings and orders
        </p>
      </div>

      <Divider />

      {/* MAIN GRID */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* SIDEBAR */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 lg:p-6">

          <div className="flex flex-col gap-2">

            {menu.map((item, index) => {
              const isActive = location.pathname === item.path;

              return (
                <div
                  key={index}
                  onClick={() => handleClick(item)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition cursor-pointer
                    ${
                      isActive
                        ? "bg-green-600 text-white shadow"
                        : "text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                  `}
                >
                  {item.name}
                </div>
              );
            })}

          </div>

        </div>

        {/* CONTENT AREA */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 min-h-[500px]">

          <Routes>
            <Route path="/" element={<UserDetails />} />
            <Route path="/orders" element={<Order />} />
            <Route
              path="/orders/:orderId/:orderItemId"
              element={<OrderDetails />}
            />
            <Route path="/profile" element={<UserDetails />} />
            <Route path="/saved-card" element={<SavedCards />} />
            <Route path="/addresses" element={<Addresses />} />
          </Routes>

        </div>
      </div>

      {/* SNACKBAR */}
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={user.error ? "error" : "success"}
          variant="filled"
        >
          {user.error
            ? user.error
            : orders.orderCanceled
            ? "Order canceled successfully"
            : "Profile updated successfully"}
        </Alert>
      </Snackbar>

    </div>
  );
};

export default Profile;