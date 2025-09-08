// src/components/ProductCard.jsx
import { useState } from 'react';
import { gsap } from 'gsap';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import Notification from './Notification'; // ← Import notifikasi

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = () => {
        // Tambahkan ke keranjang
        addToCart(product);

        // Ubah status jadi "sudah ditambahkan"
        setIsAdded(true);

        // Animasi centang
        gsap.fromTo(
            '.checkmark',
            { opacity: 0, scale: 0.5 },
            { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.7)' }
        );

        // ✅ Tampilkan notifikasi langsung
        const notification = document.createElement('div');
        notification.innerHTML = `
      <div class="fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg bg-green-600 text-white flex items-center gap-2 text-sm">
        Produk berhasil ditambahkan ke keranjang!
      </div>
    `;
        document.body.appendChild(notification);

        // Hapus notifikasi setelah 3 detik
        setTimeout(() => {
            if (notification && notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);

        // Kembali ke tombol normal setelah 1.5 detik
        setTimeout(() => {
            setIsAdded(false);
        }, 1500);
    };

    return (
        <div className="bg-gray-50 rounded-xl overflow-hidden shadow hover:shadow-xl transition group">
            <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="p-5">
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <p className="text-indigo-600 font-bold mt-1">Rp {product.price.toLocaleString()}</p>

                <button
                    onClick={handleAddToCart}
                    disabled={isAdded}
                    className={`w-full py-2 px-4 rounded text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 mt-3
            ${isAdded
                            ? 'bg-green-100 text-green-700 cursor-not-allowed'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-md'
                        }
          `}
                >
                    {isAdded ? (
                        <>
                            <span className="checkmark opacity-0">✅</span>
                            <span>Sudah Dipesan</span>
                        </>
                    ) : (
                        '+ Keranjang'
                    )}
                </button>

                <button
                    onClick={() =>
                        isInWishlist(product.id)
                            ? removeFromWishlist(product.id)
                            : addToWishlist(product)
                    }
                    className={`w-8 h-8 rounded-full flex items-center justify-center mt-2 ${isInWishlist(product.id)
                            ? 'bg-red-100 text-red-600'
                            : 'bg-gray-100 hover:bg-gray-200'
                        } transition`}
                >
                    ❤️
                </button>
            </div>
        </div>
    );
}