// src/pages/CheckoutPage.jsx
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function CheckoutPage() {
    const { cart } = useCart();
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', address: '', payment: 'transfer'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Pesanan berhasil! Terima kasih.');
    };

    const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="py-20">
            <div className="container mx-auto px-6 max-w-4xl">
                <h2 className="text-3xl font-bold mb-8">Checkout</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <input name="name" placeholder="Nama Lengkap" className="w-full p-3 border rounded" onChange={handleChange} required />
                        <input name="email" type="email" placeholder="Email" className="w-full p-3 border rounded" onChange={handleChange} required />
                        <input name="phone" placeholder="No HP" className="w-full p-3 border rounded" onChange={handleChange} required />
                        <textarea name="address" placeholder="Alamat Lengkap" className="w-full p-3 border rounded" rows="4" onChange={handleChange} required></textarea>
                        <select name="payment" className="w-full p-3 border rounded" onChange={handleChange}>
                            <option value="transfer">Transfer Bank</option>
                            <option value="cod">COD</option>
                            <option value="e-wallet">E-Wallet</option>
                        </select>
                        <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg">Bayar Sekarang</button>
                    </form>

                    {/* Ringkasan */}
                    <div className="bg-gray-50 p-6 rounded-xl">
                        <h3 className="font-bold text-lg mb-4">Ringkasan Pesanan</h3>
                        <ul className="space-y-2 mb-4">
                            {cart.items.map(item => (
                                <li key={item.id} className="flex justify-between">
                                    <span>{item.name} x{item.quantity}</span>
                                    <span>Rp {(item.price * item.quantity).toLocaleString()}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="border-t pt-4 font-bold">
                            Total: Rp {total.toLocaleString()}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}