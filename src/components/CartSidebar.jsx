// src/components/CartSidebar.jsx
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useCart } from '../context/CartContext';

export default function CartSidebar() {
    const { cart, closeCart, removeFromCart, updateQuantity } = useCart();
    const sidebarRef = useRef();
    const backdropRef = useRef();

    const tl = useRef();

    useEffect(() => {
        tl.current = gsap.timeline({ paused: true });
        tl.current
            .to(sidebarRef.current, { x: '0%', duration: 0.5, ease: 'power3.out' })
            .to(backdropRef.current, { opacity: 1, display: 'block' }, 0);
    }, []);

    useEffect(() => {
        if (cart.isOpen) {
            tl.current.play();
        } else {
            tl.current.reverse();
        }
    }, [cart.isOpen]);

    const totalPrice = cart.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <>
            {/* Backdrop */}
            <div
                ref={backdropRef}
                className="fixed inset-0 bg-black bg-opacity-50 z-40 hidden"
                onClick={closeCart}
            ></div>

            {/* Sidebar */}
            <div
                ref={sidebarRef}
                className="fixed top-0 right-0 w-80 h-full bg-white shadow-xl z-50 transform translate-x-full"
            >
                <div className="p-6 flex justify-between items-center border-b">
                    <h3 className="text-xl font-semibold">Keranjang Belanja</h3>
                    <button onClick={closeCart} className="text-2xl">&times;</button>
                </div>

                <div className="flex-1 p-6 overflow-y-auto max-h-[calc(100vh-200px)]">
                    {cart.items.length === 0 ? (
                        <p className="text-gray-500">Keranjang kosong</p>
                    ) : (
                        <ul className="space-y-4">
                            {cart.items.map((item) => (
                                <li
                                    key={item.id}
                                    className="flex gap-3 border-b pb-3"
                                    ref={(el) => {
                                        if (el)
                                            gsap.fromTo(
                                                el,
                                                { opacity: 0, x: 20 },
                                                { opacity: 1, x: 0, duration: 0.4 }
                                            );
                                    }}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-16 h-16 object-cover rounded"
                                    />
                                    <div className="flex-1">
                                        <h4 className="font-medium">{item.name}</h4>
                                        <p className="text-indigo-600 font-semibold">Rp {item.price.toLocaleString()}</p>
                                        <div className="flex items-center mt-1">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="w-6 h-6 flex items-center justify-center border rounded-l"
                                            >
                                                -
                                            </button>
                                            <span className="px-2 py-1 border-t border-b">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-6 h-6 flex items-center justify-center border rounded-r"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-red-500 text-sm"
                                    >
                                        ×
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {cart.items.length > 0 && (
                    <div className="p-6 border-t">
                        <div className="flex justify-between font-bold mb-4">
                            <span>Total:</span>
                            <span>Rp {totalPrice.toLocaleString()}</span>
                        </div>
                        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg">
                            Checkout
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}