import React from "react";
import Banner from "./Banner/Banner";
import HomeCategory from "./HomeCategory/HomeCategory";
import ElectronicCategory from "./Electronic Category/ElectronicCategory";
import { Backdrop, Button, CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";
import StorefrontIcon from "@mui/icons-material/Storefront";
import { useAppSelector } from "../../../Redux Toolkit/Store";
import DealSlider from "./Deals/Deals";
import RecentlyAdded from "./RecentlyAdded/RecentlyAdded";

const Home = () => {
  const { homePage } = useAppSelector((store) => store);
  const navigate = useNavigate();

  const becomeSellerClick = () => {
    navigate("/become-seller");
  };

  return (
    <>
      {!homePage.loading ? (
        <div className="space-y-5 lg:space-y-10 relative bg-white">
          <Banner />

          {/* ================= DEALS SECTION ================= */}
          {homePage.homePageData?.deals && (
            <section className="pt-10">
              <div className="text-center space-y-4">
                <h1 className="text-5xl lg:text-7xl font-black text-gray-900 tracking-tighter uppercase">
                  Trending <span className="text-green-600 italic">Deals</span>
                </h1>
                <p className="text-gray-400 font-medium tracking-widest uppercase text-sm">
                  Dont miss out on our exclusive offers across categories - limited time only!
                </p>
                <div className="h-1 w-32 bg-green-600 mx-auto rounded-full"></div>
              </div>

              <DealSlider />
              <HomeCategory />
            </section>
          )}

          {/* ================= SHOP BY CATEGORY ================= */}
          {homePage.homePageData?.shopByCategories && (
            <section className="flex flex-col justify-center items-center py-20 px-5 lg:px-20"></section>
          )}

          {/* ================= RECENTLY ADDED PRODUCTS ================= */}
          {/* <RecentlyAdded /> */}

          {/* ================= SELLER SECTION ================= */}
          {/* <section className="lg:px-20 relative h-[200px] lg:h-[450px] object-cover">
            <img
              className="w-full h-full object-cover brightness-75"
              src={"/seller_banner_image.jpg"}
              alt=""
            />

            <div className="absolute top-1/2 left-4 lg:left-[15rem] transform -translate-y-1/2 font-semibold lg:text-4xl space-y-3 text-white">
              
              <h1>Sell Your Product</h1>

              <p className="text-lg md:text-2xl">
                With{" "}
                <strong className="text-green-400 text-3xl md:text-5xl pl-2">
                  Fusion Nest
                </strong>
              </p>

              <div className="pt-6 flex justify-center">
                <Button
                  onClick={becomeSellerClick}
                  startIcon={<StorefrontIcon />}
                  variant="contained"
                  sx={{
                    background: "linear-gradient(90deg,#16a34a,#059669)",
                    borderRadius: "30px",
                    padding: "10px 25px",
                    fontWeight: "bold",
                    textTransform: "none",
                    boxShadow: "0 8px 20px rgba(0,128,0,0.4)",
                  }}
                >
                  Become Seller
                </Button>
              </div>

            </div>
          </section> */}
        </div>
      ) : (
        <Backdrop open={true}>
          <CircularProgress sx={{ color: "#16a34a" }} />
        </Backdrop>
      )}
    </>
  );
};

export default Home;
