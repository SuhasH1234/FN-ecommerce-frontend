import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Button, FormControl, IconButton, InputLabel, Menu, MenuItem, Select, styled } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../../Redux Toolkit/Store';
import type { Coupon } from '../../../types/couponTypes';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { deleteCoupon } from '../../../Redux Toolkit/Admin/AdminCouponSlice';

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

const couponStatuses = [
    { status: 'ALL', title: 'All Coupons' },
    { status: 'ACTIVE', title: 'Active' },
    { status: 'DEACTIVATED', title: 'Deactivated' }
];

export default function CouponTable() {
    const [filterStatus, setFilterStatus] = React.useState('ALL');
    const { adminCoupon } = useAppSelector(store => store);
    const dispatch = useAppDispatch();

    const handleDeleteCoupon = (id: number) => {
        dispatch(deleteCoupon({ id, jwt: localStorage.getItem("jwt") || "" }));
    }

    const filteredCoupons = adminCoupon.coupons?.filter(coupon => {
        if (filterStatus === 'ALL') return true;
        if (filterStatus === 'ACTIVE') return coupon.active;
        if (filterStatus === 'DEACTIVATED') return !coupon.active;
        return true;
    });

    return (
        <>
            <div className='pb-5 w-60'>
                <FormControl fullWidth size="small">
                    <InputLabel id="status-filter-label">Filter Status</InputLabel>
                    <Select
                        labelId="status-filter-label"
                        id="status-filter"
                        value={filterStatus}
                        label="Filter Status"
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        {couponStatuses.map((status) => (
                            <MenuItem key={status.status} value={status.status}>{status.title}</MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </div>

            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 700 }} aria-label="customized table">
                    <TableHead>
                        <TableRow>
                            <StyledTableCell>Coupon Code</StyledTableCell>
                            <StyledTableCell >Start Date</StyledTableCell>
                            <StyledTableCell >End Date</StyledTableCell>
                            <StyledTableCell >Min Order Value</StyledTableCell>
                            <StyledTableCell >Discount %</StyledTableCell>
                            <StyledTableCell align="right">Status</StyledTableCell>
                            <StyledTableCell align="right">Delete</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredCoupons?.map((coupon: Coupon) => (
                            <StyledTableRow key={coupon.id}>
                                <StyledTableCell component="th" scope="row" className="font-bold">
                                    {coupon.code}
                                </StyledTableCell>
                                <StyledTableCell >{coupon.validityStartDate}</StyledTableCell>
                                <StyledTableCell >{coupon.validityEndDate}</StyledTableCell>
                                <StyledTableCell >₹{coupon.minimumOrderValue}</StyledTableCell>
                                <StyledTableCell >{coupon.discountPercentage}%</StyledTableCell>
                                <StyledTableCell align="right">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${coupon.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {coupon.active ? "Active" : "Deactivated"}
                                    </span>
                                </StyledTableCell>
                                <StyledTableCell align="right">
                                    <IconButton onClick={() => handleDeleteCoupon(coupon.id)}>
                                        <DeleteOutlineIcon className='text-red-700 cursor-pointer' />
                                    </IconButton>
                                </StyledTableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
                {filteredCoupons?.length === 0 && (
                    <div className='p-10 text-center text-gray-500 font-medium'>
                        no data to show
                    </div>
                )}
            </TableContainer>
        </>
    );
}
