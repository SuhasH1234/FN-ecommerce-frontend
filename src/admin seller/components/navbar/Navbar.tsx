import React from "react";
import MenuIcon from "@mui/icons-material/Menu";
import { Drawer, IconButton } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Navbar = ({ DrawerList }: any) => {
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  return (
    <>
      <div className="relative h-[10vh] flex items-center px-6 bg-white border-b border-green-100 shadow-sm">

        {/* Left Section */}
        <div className="flex items-center gap-3 z-10">
          <h1
            onClick={() => navigate("/")}
            className="logo cursor-pointer text-lg md:text-2xl  text-green-700"
          >
            Fusion Nest
          </h1>
        </div>

        {/* Center Section */}
        {/* <div className="absolute left-1/2 transform -translate-x-1/2">
          <span className="logo cursor-pointer text-lg md:text-2xl text-green-700">
            Admin Panel
          </span>
        </div> */}

      </div>

      <Drawer open={open} onClose={toggleDrawer(false)}>
        <DrawerList toggleDrawer={toggleDrawer} />
      </Drawer>
    </>
  );
};

export default Navbar;