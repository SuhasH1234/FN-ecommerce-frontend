import React, { useState } from "react";
import PricingCard from "../Cart/PricingCard";
import { Box, Button, Modal } from "@mui/material";
import { useNavigate } from "react-router-dom";
import AddressForm from "./AddresssForm";
import AddressCard from "./AddressCard";
import AddIcon from "@mui/icons-material/Add";
import { createOrder } from "../../../Redux Toolkit/Customer/OrderSlice";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 450,
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: "12px",
  p: 4,
};

const AddressPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((store) => store);

  const [selectedAddressIndex, setSelectedAddressIndex] = useState(0);
  const [open, setOpen] = useState(false);

  // Only Razorpay
  const paymentGateway = "RAZORPAY";

  const handleAddressChange = (event: any) => {
    setSelectedAddressIndex(event.target.value);
  };

  const handleCreateOrder = () => {
    if (user.user?.addresses) {
      dispatch(
        createOrder({
          paymentGateway,
          address: user.user?.addresses[selectedAddressIndex],
          jwt: localStorage.getItem("jwt") || "",
        })
      );
    }
  };

  return (
    <div className="pt-10 px-5 sm:px-10 md:px-24 lg:px-40 min-h-screen bg-gray-50">
      <div className="space-y-8 lg:space-y-0 lg:grid grid-cols-3 lg:gap-10">

        {/* LEFT SIDE - ADDRESS */}
        <div className="col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-lg">
              Select Delivery Address
            </span>
            <Button onClick={() => setOpen(true)} variant="outlined">
              Add New Address
            </Button>
          </div>

          <div className="text-sm font-medium space-y-4">
            <p className="text-gray-600">Saved Addresses</p>

            <div className="space-y-3">
              {user.user?.addresses?.map((item, index) => (
                <AddressCard
                  key={item.id}
                  item={item}
                  selectedValue={selectedAddressIndex}
                  value={index}
                  handleChange={handleAddressChange}
                />
              ))}
            </div>
          </div>

          <div className="py-4 px-5 rounded-md border bg-white">
            <Button onClick={() => setOpen(true)} startIcon={<AddIcon />}>
              Add New Address
            </Button>
          </div>
        </div>

        {/* RIGHT SIDE - PAYMENT */}
        <div className="col-span-1 text-sm space-y-5">

          {/* Razorpay Info Card */}
          <section className="space-y-4 border bg-white p-5 rounded-xl shadow-sm text-center">
            <h1 className="font-semibold text-gray-700">
              Payment Method
            </h1>

            <div className="flex flex-col items-center gap-3">
              <img
                className="h-10 object-contain"
                src="https://razorpay.com/newsroom-content/uploads/2020/12/output-onlinepngtools-1-1.png"
                alt="Razorpay"
              />
              <span className="text-sm font-medium text-gray-600">
                Secure payment via Razorpay
              </span>
            </div>
          </section>

          {/* Pricing Section */}
          <section className="border rounded-xl bg-white shadow-sm">
            <PricingCard />
            <div className="p-5">
              <Button
                onClick={handleCreateOrder}
                sx={{ py: "12px" }}
                variant="contained"
                fullWidth
              >
                Proceed to Pay
              </Button>
            </div>
          </section>
        </div>
      </div>

      {/* MODAL */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Box sx={style}>
          <AddressForm
            paymentGateway={paymentGateway}
            handleClose={() => setOpen(false)}
          />
        </Box>
      </Modal>
    </div>
  );
};

export default AddressPage;