import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // ✅ Aman karena dalam provider

export default function Navbar() {
    const { toggleCart, cart } = useCart(); // ✅ Sekarang tidak error

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="font-bold text-xl text-indigo-600">TokoKita</Link>

                <nav className="hidden md:flex space-x-8">
                    <Link to="/" className="text-gray-700 hover:text-indigo-600">Beranda</Link>
                    <Link to="/produk" className="text-gray-700 hover:text-indigo-600">Produk</Link>
                    <Link to="/cart" className="text-gray-700 hover:text-indigo-600">Keranjang</Link>
                </nav>

                <button onClick={toggleCart} className="relative">
                    <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13v8a2 2 0 002 2h6a2 2 0 002-2v-8m-8-8v2m8-2v2" />
                    </svg>
                    {cart.items.length > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                            {cart.items.reduce((sum, item) => sum + item.quantity, 0)}
                        </span>
                    )}
                </button>
            </div>
        </header>
    );
}