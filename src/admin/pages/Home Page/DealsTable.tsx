import {
  Box,
  IconButton,
  Modal,
  Paper,
  styled,
  Table,
  TableBody,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  deleteDeal,
  getAllDeals,
} from "../../../Redux Toolkit/Admin/DealSlice";
import UpdateDealForm from "./UpdateDealForm";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

const DealsTable = () => {
  const { deal } = useAppSelector((store) => store);
  const [selectedDealId, setSelectedDealId] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const dispatch = useAppDispatch();

  const handleOpen = (id: number) => () => {
    setSelectedDealId(id);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedDealId(null);
  };

  // ✅ FIXED DELETE FUNCTION
  const handleDelete = (id: number) => async () => {
    try {
      await dispatch(deleteDeal(id)).unwrap();
      dispatch(getAllDeals()); // refresh list after delete
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  useEffect(() => {
    dispatch(getAllDeals());
  }, [dispatch]);

  return (
    <>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }}>
          <TableHead>
            <TableRow>
              <StyledTableCell>No</StyledTableCell>
              <StyledTableCell>Image</StyledTableCell>
              <StyledTableCell>Category</StyledTableCell>
              <StyledTableCell>Discount</StyledTableCell>
              <StyledTableCell align="right">Edit</StyledTableCell>
              <StyledTableCell align="right">Delete</StyledTableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {deal.deals?.map((item: any, index: number) => (
              <StyledTableRow key={item.id}>
                <StyledTableCell>{index + 1}</StyledTableCell>

                <StyledTableCell>
                  <img
                    className="w-20 rounded-md"
                    src={item.category?.image}
                    alt=""
                  />
                </StyledTableCell>

                <StyledTableCell>{item.category?.categoryId}</StyledTableCell>

                <StyledTableCell>{item.discount}%</StyledTableCell>

                <StyledTableCell align="right">
                  <IconButton onClick={handleOpen(item.id)}>
                    <EditIcon className="text-orange-400" />
                  </IconButton>
                </StyledTableCell>

                <StyledTableCell align="right">
                  <IconButton onClick={handleDelete(item.id)}>
                    <DeleteIcon className="text-red-600" />
                  </IconButton>
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Modal */}
      {selectedDealId !== null && (
        <Modal open={open} onClose={handleClose}>
          <Box sx={style}>
            <UpdateDealForm id={selectedDealId} />
          </Box>
        </Modal>
      )}
    </>
  );
};

export default DealsTable;
