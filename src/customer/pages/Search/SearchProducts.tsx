import React, { useState } from 'react'
import type { ChangeEvent } from 'react'
import { searchProduct } from '../../../Redux Toolkit/Customer/ProductSlice';
import { useAppDispatch, useAppSelector } from '../../../Redux Toolkit/Store';
import ProductCard from '../Products/ProductCard/ProductCard';
import SearchIcon from '@mui/icons-material/Search';
import { CircularProgress, IconButton, InputBase, Paper } from '@mui/material';

const SearchProducts = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useAppDispatch();
  const { products } = useAppSelector(store => store);

  // Debounce timer ref
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    // Debounced live search (500ms)
    if (timerRef.current) clearTimeout(timerRef.current);
    if (value.trim()) {
      timerRef.current = setTimeout(() => {
        dispatch(searchProduct(value.trim()));
      }, 500);
    }
  };

  const handleProductSearch = () => {
    if (searchQuery.trim()) {
      dispatch(searchProduct(searchQuery.trim()));
    }
  };

  return (
    <div className='min-h-screen px-5 lg:px-20'>
      <div className="flex justify-center py-8">
        <Paper
          elevation={3}
          sx={{
            display: 'flex',
            alignItems: 'center',
            width: '100%',
            maxWidth: 600,
            borderRadius: '50px',
            px: 2,
            py: 0.5,
          }}
        >
          <InputBase
            sx={{ ml: 1, flex: 1 }}
            placeholder="Search by product name or category..."
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleProductSearch();
              }
            }}
            autoFocus
          />
          <IconButton onClick={handleProductSearch} sx={{ p: '10px' }}>
            {products.loading ? (
              <CircularProgress size={20} />
            ) : (
              <SearchIcon />
            )}
          </IconButton>
        </Paper>
      </div>

      <section>
        {products.loading ? (
          <div className='h-[50vh] flex justify-center items-center'>
            <CircularProgress sx={{ color: '#16a34a' }} />
          </div>
        ) : products.searchProduct?.length > 0 ? (
          <section className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-5 px-5 justify-center">
            {products.searchProduct.map((item: any, index: number) => (
              <div key={index * 9} className="">
                <ProductCard item={item} />
              </div>
            ))}
          </section>
        ) : searchQuery.trim() ? (
          <div className='h-[50vh] flex flex-col justify-center items-center gap-4'>
            <img
              className='w-40 opacity-50'
              src="https://cdn.pixabay.com/photo/2022/05/28/10/45/oops-7227010_960_720.png"
              alt="Not found"
            />
            <h1 className='font-bold text-xl text-center'>
              No products found for{" "}
              <span className='text-green-600 uppercase'>"{searchQuery}"</span>
            </h1>
            <p className='text-gray-500 text-sm'>Try searching with a different keyword</p>
          </div>
        ) : (
          <div className='h-[60vh] flex flex-col justify-center items-center gap-3'>
            <SearchIcon sx={{ fontSize: 80, color: '#d1d5db' }} />
            <h1 className='font-bold text-3xl text-gray-400'>
              Search for Products
            </h1>
            <p className='text-gray-400 text-sm'>Type a product name or category above</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default SearchProducts;