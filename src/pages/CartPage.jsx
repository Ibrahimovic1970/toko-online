// src/pages/CartPage.jsx
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useCart } from '../context/CartContext';

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity } = useCart();
    const sectionRef = useRef();

    // Animasi saat halaman dimuat
    useEffect(() => {
        gsap.fromTo(
            sectionRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
        );
    }, []);

    // Animasi saat jumlah item berubah
    useEffect(() => {
        const quantityElements = document.querySelectorAll('.quantity-item');
        quantityElements.forEach((el) => {
            gsap.fromTo(
                el,
                { scale: 0.8, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' }
            );
        });
    }, [cart.items]); // Trigger ulang saat cart.items berubah

    const totalPrice = cart.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <section ref={sectionRef} className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold mb-8">Keranjang Belanja</h2>
                {cart.items.length === 0 ? (
                    <p className="text-gray-500 text-center py-10">Keranjang Anda kosong.</p>
                ) : (
                    <div className="bg-white rounded-xl shadow-md overflow-hidden">
                        {/* List Produk */}
                        <ul className="divide-y divide-gray-200">
                            {cart.items.map((item) => (
                                <li key={item.id} className="p-6 flex items-center gap-4">
                                    {/* Gambar */}
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-16 h-16 object-cover rounded"
                                    />

                                    {/* Detail Produk */}
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-800">{item.name}</h3>
                                        <p className="text-indigo-600 font-medium">
                                            Rp {item.price.toLocaleString()}
                                        </p>
                                    </div>

                                    {/* Jumlah & Tombol */}
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100 transition"
                                        >
                                            −
                                        </button>
                                        <span
                                            className="quantity-item w-8 text-center font-medium text-gray-800"
                                            key={item.quantity} // Penting: key berubah saat quantity berubah → trigger animasi
                                        >
                                            {item.quantity}
                                        </span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100 transition"
                                        >
                                            +
                                        </button>
                                    </div>

                                    {/* Hapus */}
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-red-500 hover:text-red-700 ml-2 text-xl"
                                    >
                                        ×
                                    </button>
                                </li>
                            ))}
                        </ul>

                        {/* Total & Checkout */}
                        <div className="p-6 bg-gray-50 border-t">
                            <div className="flex justify-between font-bold mb-4">
                                <span>Total:</span>
                                <span>Rp {totalPrice.toLocaleString()}</span>
                            </div>
                            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg transition transform hover:scale-105">
                                Checkout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}