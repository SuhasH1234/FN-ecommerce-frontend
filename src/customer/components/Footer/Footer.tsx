import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../../Redux Toolkit/Store";
import { Box, Button } from "@mui/material";
import StorefrontIcon from "@mui/icons-material/Storefront";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";

const Footer = () => {
  const navigate = useNavigate();
  const { sellers } = useAppSelector((store) => store);

  const [activeSection, setActiveSection] = useState<
    "about" | "contact" | null
  >(null);

  const becomeSellerClick = () => {
    if (sellers.profile?.id) {
      navigate("/seller");
    } else {
      navigate("/become-seller");
    }
  };

  const handleHomeClick = () => {
    setActiveSection(null);
    navigate("/");
  };

  const handleAboutClick = () => {
    setActiveSection("about");
  };

  const handleContactClick = () => {
    setActiveSection("contact");
  };

  return (
    <Box component="footer" className="mt-20 bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-gray-700 pb-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="logo cursor-pointer text-lg md:text-2xl  text-green-500">Fushion Nest</h2>
            <p className="text-sm mt-2 text-white-400 max-w-sm">
              Your trusted online destination for fashion, lifestyle, and home
              essentials.
            </p>
          </div>

          {/* Navigation */}
          <ul className="flex flex-wrap justify-center gap-8 text-gray-300 text-sm font-medium">
            <li
              className="hover:text-white cursor-pointer transition"
              onClick={handleHomeClick}
            >
              Home
            </li>
            <li
              className="hover:text-white cursor-pointer transition"
              onClick={handleAboutClick}
            >
              About
            </li>
            <li
              className="hover:text-white cursor-pointer transition"
              onClick={handleContactClick}
            >
              Contact
            </li>
          </ul>

          {/* Seller Button */}
          <div>
            <Button
              onClick={becomeSellerClick}
              variant="contained"
              startIcon={<StorefrontIcon />}
              sx={{
                backgroundColor: "#00927c",
                "&:hover": { backgroundColor: "#007f6b" },
              }}
            >
              Become Seller
            </Button>
          </div>
        </div>

        {/* DYNAMIC CONTENT SECTION */}
        {activeSection && (
          <div className="mt-10 text-gray-300 max-w-3xl mx-auto text-center space-y-4">
            {activeSection === "about" && (
              <>
                <h3 className="text-xl font-semibold text-white">
                  About Fushion Nest
                </h3>
                <p className="text-sm leading-relaxed">
                  Fushion Nest is a modern online marketplace dedicated to
                  bringing you high-quality products across multiple categories
                  including men's and women's fashion, clothing, accessories,
                  furniture, kitchen essentials, and lifestyle products.
                </p>
                <p className="text-sm leading-relaxed">
                  We aim to provide customers with a seamless shopping
                  experience, affordable pricing, and trusted sellers — all in
                  one platform.
                </p>
              </>
            )}

            {activeSection === "contact" && (
              <>
                <h3 className="text-xl font-semibold text-white">Contact Us</h3>
                <div className="flex flex-col items-center gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <PhoneIcon fontSize="small" />
                    <span>+91 9876543210</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <EmailIcon fontSize="small" />
                    <span>support@fushionnest.com</span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  Our support team is available Monday – Saturday, 9:00 AM –
                  6:00 PM.
                </p>
              </>
            )}
          </div>
        )}

        {/* Bottom */}
        <div className="mt-12 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Fushion Nest. All rights reserved.
        </div>
      </div>
    </Box>
  );
};

export default Footer;
