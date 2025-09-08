// src/pages/Home.jsx
import { useEffect } from 'react';
import { gsap } from 'gsap';
import ProductCard from '../components/ProductCard';

// Import gambar dari assets
import smartphoneImg from '../assets/hp.png';
import laptopImg from '../assets/laptop.png';
import headphoneImg from '../assets/hp.png';
import smartwatchImg from '../assets/laptop.png';


const products = [
    { id: 1, name: 'Smartphone X', price: 4500000, image: smartphoneImg },
    { id: 2, name: 'Laptop Pro', price: 12000000, image: laptopImg },
    { id: 3, name: 'Headphone', price: 850000, image: headphoneImg },
    { id: 4, name: 'Smartwatch', price: 1200000, image: smartwatchImg },
];

export default function Home() {
    useEffect(() => {
        gsap.fromTo(
            '.hero-title',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
        );
    }, []);

    return (
        <div className="min-h-screen bg-gray-50">
            <section className="relative bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-24 overflow-hidden">
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <h1 className="hero-title text-4xl md:text-6xl font-bold text-gray-800 mb-4">
                        Selamat Datang di <span className="text-indigo-600">TokoKita</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        Temukan produk terbaik dengan harga terjangkau.
                    </p>
                    <a href="/produk" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg shadow-lg transition transform hover:scale-105">
                        Lihat Produk
                    </a>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Produk Populer</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}