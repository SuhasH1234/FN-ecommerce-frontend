import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button, IconButton, styled } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import {
  deleteProduct,
  fetchSellerProducts,
  updateProductStock,
} from "../../../Redux Toolkit/Seller/sellerProductSlice";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#111827", // dark gray
    color: "#ffffff",
    fontWeight: 600,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: "#f9fafb",
  },
  "&:hover": {
    backgroundColor: "#f3f4f6",
  },
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export default function ProductTable() {
  const { sellerProduct } = useAppSelector((store) => store);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  React.useEffect(() => {
    dispatch(fetchSellerProducts(localStorage.getItem("jwt")));
  }, [dispatch]);

  const handleUpdateStock =
    (id: number | undefined) => () => {
      dispatch(updateProductStock(id));
    };

  const handleDeleteProduct = (productId: number) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      dispatch(deleteProduct(productId));
    }
  };

  return (
    <div className="w-full">

      {/* Responsive Wrapper */}
      <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white">

        <TableContainer component={Paper} elevation={0}>
          <Table sx={{ minWidth: 900 }}>
            <TableHead>
              <TableRow>
                <StyledTableCell>Images</StyledTableCell>
                <StyledTableCell align="right">Title</StyledTableCell>
                <StyledTableCell align="right">MRP</StyledTableCell>
                <StyledTableCell align="right">Selling Price</StyledTableCell>
                <StyledTableCell align="right">Color</StyledTableCell>
                <StyledTableCell align="right">Stock</StyledTableCell>
                <StyledTableCell align="right">Update</StyledTableCell>
                <StyledTableCell align="right">Delete</StyledTableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {sellerProduct.products?.map((item) => (
                <StyledTableRow key={item.id}>
                  {/* Images */}
                  <StyledTableCell>
                    <div className="flex gap-2 flex-wrap">
                      {item.images?.map((image: string, index: number) => (
                        <img
                          key={index}
                          className="w-16 h-16 object-cover rounded-lg border"
                          src={image}
                          alt=""
                        />
                      ))}
                    </div>
                  </StyledTableCell>

                  {/* Title */}
                  <StyledTableCell align="right" className="font-medium">
                    {item.title}
                  </StyledTableCell>

                  {/* Prices */}
                  <StyledTableCell align="right">
                    ₹{item.mrpPrice}
                  </StyledTableCell>

                  <StyledTableCell
                    align="right"
                    className="text-green-600 font-semibold"
                  >
                    ₹{item.sellingPrice}
                  </StyledTableCell>

                  {/* Color */}
                  <StyledTableCell align="right">
                    {item.color}
                  </StyledTableCell>

                  {/* Stock Button */}
                  <StyledTableCell align="right">
                    <Button
                      onClick={handleUpdateStock(item.id)}
                      size="small"
                      variant="contained"
                      className={`!rounded-lg !text-xs ${item.in_stock
                        ? "!bg-green-600 hover:!bg-green-700"
                        : "!bg-red-500 hover:!bg-red-600"
                        }`}
                    >
                      {item.in_stock ? "In Stock" : "Out of Stock"}
                    </Button>
                  </StyledTableCell>

                  {/* Update Button */}
                  <StyledTableCell align="right">
                    <IconButton
                      onClick={() =>
                        navigate("/seller/update-product/" + item.id)
                      }
                      className="!bg-blue-100 hover:!bg-blue-200 !rounded-lg"
                    >
                      <EditIcon className="text-blue-600" />
                    </IconButton>
                  </StyledTableCell>

                  {/* Delete Button */}
                  <StyledTableCell align="right">
                    <IconButton
                      onClick={() => item.id && handleDeleteProduct(item.id)}
                      className="!bg-red-100 hover:!bg-red-200 !rounded-lg"
                    >
                      <DeleteIcon className="text-red-600" />
                    </IconButton>
                  </StyledTableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        {sellerProduct.products?.length === 0 && (
          <div className="p-10 text-center text-gray-500 font-medium">
            no data to show
          </div>
        )}
      </div>
    </div>
  );
}