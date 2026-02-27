import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useAppDispatch, useAppSelector } from '../../../Redux Toolkit/Store';
import { fetchTransactionsBySeller } from '../../../Redux Toolkit/Seller/transactionSlice';
import type { Transaction } from '../../../types/Transaction';
import { redableDateTime } from '../../../util/redableDateTime';

import { CircularProgress, styled, tableCellClasses } from '@mui/material';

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
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

const orderStatusColor: Record<string, { color: string, label: string }> = {
  PENDING: { color: '#FFA500', label: 'PENDING' },
  SHIPPED: { color: '#1E90FF', label: 'SHIPPED' },
  DELIVERED: { color: '#32CD32', label: 'DELIVERED' },
  CANCELLED: { color: '#FF0000', label: 'CANCELLED' }
};

const getStatusStyles = (status: string) => {
  const config = orderStatusColor[status] || { color: '#888', label: status };
  return {
    backgroundColor: `${config.color}15`,
    color: config.color,
    border: `1px solid ${config.color}`,
    padding: '3px 10px',
    borderRadius: '12px',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    display: 'inline-block'
  };
};

export default function TransactionTable() {
  const { transaction } = useAppSelector(store => store);
  const dispatch = useAppDispatch();

  React.useEffect(() => {
    dispatch(fetchTransactionsBySeller(localStorage.getItem("jwt") || ""));
  }, [dispatch]);

  if (transaction.loading) {
    return (
      <div className='flex justify-center items-center h-[50vh]'>
        <CircularProgress />
      </div>
    );
  }

  return (
    <>
      <TableContainer component={Paper} elevation={3}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Date</StyledTableCell>
              <StyledTableCell>Customer Details</StyledTableCell>
              <StyledTableCell>Order Details</StyledTableCell>
              <StyledTableCell align="right">Amount</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transaction.transactions.map((item: Transaction) => (
              <StyledTableRow key={item.id}>
                <StyledTableCell align="left">
                  <div className='space-y-1'>
                    <h1 className='font-bold text-gray-800'>{redableDateTime(item.date).split("at")[0]}</h1>
                    <h1 className='text-xs text-slate-500 font-medium'>{redableDateTime(item.date).split("at")[1]}</h1>
                  </div>
                </StyledTableCell>
                <StyledTableCell>
                  <div className='space-y-1'>
                    <h1 className='font-bold text-gray-900'>{item.customer.fullName}</h1>
                    <h1 className='text-xs text-blue-600 underline font-medium'>{item.customer.email}</h1>
                    <h1 className='text-xs font-bold text-gray-600'>{item.customer.mobile}</h1>
                  </div>
                </StyledTableCell>
                <StyledTableCell>
                  <div className='flex flex-col gap-2'>
                    <span className='text-sm font-semibold text-gray-700'>Order #{item.order.id}</span>
                    <div className='text-[10px] text-gray-400 font-mono'>
                      {item.order.paymentDetails?.razorpayPaymentId && (
                        <>TXN: {item.order.paymentDetails.razorpayPaymentId}</>
                      )}
                    </div>
                    <div>
                      <span style={getStatusStyles(item.order.orderStatus)}>
                        {item.order.orderStatus}
                      </span>
                    </div>
                  </div>
                </StyledTableCell>
                <StyledTableCell align="right">
                  <span className='font-extrabold text-[#16a34a] text-lg'>
                    ₹{(item.order.totalSellingPrice || 0).toLocaleString('en-IN')}
                  </span>
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
        {transaction.transactions.length === 0 && (
          <div className='p-10 text-center text-gray-500 font-medium'>
            no data to show
          </div>
        )}
      </TableContainer>
    </>
  );
}
