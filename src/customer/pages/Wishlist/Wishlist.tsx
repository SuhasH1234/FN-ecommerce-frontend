import React, { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../../Redux Toolkit/Store'
import { getWishlistByUserId } from '../../../Redux Toolkit/Customer/WishlistSlice';
import WishlistProductCard from './WishlistProductCard';

const Wishlist = () => {
    const dispatch = useAppDispatch();
    const { wishlist, auth } = useAppSelector(store => store)

    useEffect(() => {
        const jwt = localStorage.getItem("jwt");
        if (jwt) {
            dispatch(getWishlistByUserId());
        }
    }, [dispatch]);

    return (
        <div className='h-[85vh] p-5 lg:p-20'>
            {wishlist.loading ? (
                <div className="h-full flex justify-center items-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                </div>
            ) : wishlist.wishlist?.products && wishlist.wishlist.products.length > 0 ? (
                <section>
                    <h1><strong>My Wishlist</strong> &nbsp;{wishlist.wishlist.products.length} items</h1>
                    <div className='pt-10 flex flex-wrap gap-5'>
                        {wishlist.wishlist?.products?.map((item) => (
                            <WishlistProductCard key={item.id} item={item} />
                        ))}
                    </div>
                </section>
            ) : (
                <div className="h-full flex justify-center items-center flex-col">
                    <div className="text-center py-5">
                        <h1 className="text-lg font-medium">Hey, it feels so light!</h1>
                        <p className="text-gray-500 text-sm">
                            There is nothing in your wishlist. Let's add some items!
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Wishlist