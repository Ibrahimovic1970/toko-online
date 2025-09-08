// src/pages/ProductsPage.jsx
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ProductCard from '../components/ProductCard';
import FilterBar from '../components/FilterBar';

// Gambar dari assets
import smartphoneImg from '../assets/hp.png';
import laptopImg from '../assets/laptop.png';
import headphoneImg from '../assets/hp.png';
import smartwatchImg from '../assets/laptop.png';

const products = [
    {
        id: 1,
        name: 'Smartphone X',
        price: 4500000,
        image: smartphoneImg,
    },
    {
        id: 2,
        name: 'Laptop Pro',
        price: 12000000,
        image: laptopImg,
    },
    {
        id: 3,
        name: 'Headphone',
        price: 850000,
        image: headphoneImg,
    },
    {
        id: 4,
        name: 'Smartwatch',
        price: 1200000,
        image: smartwatchImg,
    },
];

export default function ProductsPage() {
    const sectionRef = useRef();

    useEffect(() => {
        gsap.fromTo(
            sectionRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8 }
        );
    }, []);

    return (
        <section ref={sectionRef} className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Semua Produk</h2>
                <FilterBar onFilter={() => { }} onSort={() => { }} />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}