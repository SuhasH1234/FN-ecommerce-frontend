import { Alert, Backdrop, Button, CircularProgress, Snackbar } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { paymentSuccess } from "../../../Redux Toolkit/Customer/OrderSlice";
import { useLocation, useNavigate } from "react-router-dom";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

const PaymentSuccessHandler = () => {
    const dispatch = useAppDispatch();
    const location = useLocation();
    const { orders } = useAppSelector(store => store);
    const navigate = useNavigate();
    const [showSuccess, setShowSuccess] = useState(false);

    const getQueryParam = (key: string): string | null => {
        const params = new URLSearchParams(location.search);
        return params.get(key);
    };

    const paymentId = getQueryParam("razorpay_payment_id");
    const paymentLinkId = getQueryParam("razorpay_payment_link_id");

    useEffect(() => {
        if (paymentId) {
            dispatch(
                paymentSuccess({
                    paymentId,
                    paymentLinkId: paymentLinkId || "",
                    jwt: localStorage.getItem("jwt") || "",
                })
            ).then(() => {
                setShowSuccess(true);
                // Redirect to orders page after 2.5 seconds
                setTimeout(() => {
                    navigate("/account/orders");
                }, 2500);
            });
        }
    }, [paymentId]);

    if (showSuccess) {
        return (
            <div className="min-h-[90vh] flex justify-center items-center bg-gradient-to-br from-green-50 to-teal-50">
                <div className="bg-white text-center p-10 w-[90%] lg:w-[35%] border rounded-2xl shadow-xl flex flex-col gap-6 items-center justify-center">
                    <CheckCircleOutlineIcon
                        sx={{ fontSize: 80, color: "#16a34a" }}
                    />
                    <h1 className="text-3xl font-bold text-gray-800">
                        Payment Successfull..!
                    </h1>
                    <p className="text-gray-500 text-sm">
                        Your order has been placed. Redirecting to your orders...
                    </p>
                    <div className="flex gap-3 mt-2">
                        <Button
                            onClick={() => navigate("/account/orders")}
                            variant="contained"
                            sx={{
                                background: "linear-gradient(90deg, #16a34a, #059669)",
                                borderRadius: "30px",
                                px: 4,
                                textTransform: "none",
                                fontWeight: "bold",
                            }}
                        >
                            Go to Orders
                        </Button>
                        <Button
                            onClick={() => navigate("/")}
                            variant="outlined"
                            sx={{
                                borderColor: "#16a34a",
                                color: "#16a34a",
                                borderRadius: "30px",
                                px: 4,
                                textTransform: "none",
                            }}
                        >
                            Continue Shopping
                        </Button>
                    </div>
                    <CircularProgress size={20} sx={{ color: "#16a34a", mt: 1 }} />
                    <p className="text-xs text-gray-400">Redirecting in 2 seconds...</p>
                </div>
            </div>
        );
    }

    return (
        <Backdrop
            sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
            open={true}
        >
            <div className="flex flex-col items-center gap-4">
                <CircularProgress color="inherit" />
                <p className="text-white text-sm">Processing your payment...</p>
            </div>
        </Backdrop>
    );
};

export default PaymentSuccessHandler;
