// src/components/Header.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Header() {
    const { cart } = useCart();
    const { wishlist } = useWishlist();
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="font-bold text-xl text-indigo-600">TokoKita</Link>

                <div className="hidden md:flex flex-1 max-w-lg mx-6">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari produk..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-l-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button className="bg-indigo-600 text-white px-4 rounded-r-full">
                        🔍
                    </button>
                </div>

                <div className="flex items-center space-x-6">
                    <Link to="/wishlist" className="text-gray-700 relative">
                        ❤️
                        {wishlist.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                                {wishlist.length}
                            </span>
                        )}
                    </Link>
                    <Link to="/cart" className="text-gray-700 relative">
                        🛒
                        {cart.items.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                                {cart.items.reduce((sum, item) => sum + item.quantity, 0)}
                            </span>
                        )}
                    </Link>
                    <Link to="/profile" className="text-gray-700">👤</Link>
                </div>
            </div>
        </header>
    );
}