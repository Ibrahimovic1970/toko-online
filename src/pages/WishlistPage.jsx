// src/pages/WishlistPage.jsx
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useWishlist } from '../context/WishlistContext';
import { Link } from 'react-router-dom';

export default function WishlistPage() {
    const { wishlist, removeFromWishlist } = useWishlist();
    const sectionRef = useRef();

    useEffect(() => {
        // Animasi halaman masuk
        gsap.fromTo(
            sectionRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
        );

        // Animasi item
        const items = document.querySelectorAll('.wishlist-item');
        items.forEach((el, i) => {
            gsap.fromTo(
                el,
                { opacity: 0, x: -30 },
                { opacity: 1, x: 0, delay: 0.2 + i * 0.1, duration: 0.6 }
            );
        });
    }, [wishlist]);

    if (wishlist.length === 0) {
        return (
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Wishlist Anda Kosong</h2>
                    <p className="text-gray-600 mb-6">Tambahkan produk favorit Anda dengan mengklik ❤️ di halaman produk.</p>
                    <Link
                        to="/produk"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg inline-block"
                    >
                        Lihat Produk
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section ref={sectionRef} className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold mb-8">Daftar Favorit Anda</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlist.map((item) => (
                        <div
                            key={item.id}
                            className="wishlist-item bg-white p-4 rounded-xl shadow hover:shadow-lg transition group"
                        >
                            <div className="flex gap-4">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-20 h-20 object-cover rounded"
                                />
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                                    <p className="text-indigo-600 font-bold">Rp {item.price.toLocaleString()}</p>
                                    <div className="flex gap-2 mt-3">
                                        <button
                                            onClick={() => removeFromWishlist(item.id)}
                                            className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center hover:bg-red-200 transition"
                                        >
                                            ×
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <Link
                        to="/produk"
                        className="inline-block bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg mr-4"
                    >
                        Lanjut Belanja
                    </Link>
                    <Link
                        to="/cart"
                        className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
                    >
                        Lihat Keranjang
                    </Link>
                </div>
            </div>
        </section>
    );
}