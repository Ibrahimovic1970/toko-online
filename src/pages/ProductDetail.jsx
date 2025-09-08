// src/pages/ProductDetail.jsx
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { gsap } from 'gsap';
import Rating from '../components/Rating';
import Breadcrumb from '../components/Breadcrumb';

// ✅ Import gambar dengan `import`, bukan `require`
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
        description: 'Smartphone canggih dengan kamera 108MP dan baterai tahan lama.',
        rating: 4.5,
        reviews: 128,
    },
];

export default function ProductDetail() {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const [quantity, setQuantity] = useState(1);
    const sectionRef = useRef();

    useEffect(() => {
        gsap.fromTo(
            sectionRef.current,
            { opacity: 0, x: -50 },
            { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' }
        );
    }, []);

    if (!product) return <div>Produk tidak ditemukan</div>;

    return (
        <section ref={sectionRef} className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <Breadcrumb items={['Home', 'Produk', product.name]} />

                <div className="flex flex-col md:flex-row gap-12">
                    <div className="md:w-1/2">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full rounded-xl shadow-md"
                        />
                    </div>
                    <div className="md:w-1/2">
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
                        <p className="text-indigo-600 text-2xl font-semibold mb-4">Rp {product.price.toLocaleString()}</p>
                        <div className="flex items-center mb-4">
                            <Rating value={product.rating} />
                            <span className="text-gray-600 ml-2">({product.reviews} ulasan)</span>
                        </div>
                        <p className="text-gray-600 mb-6">{product.description}</p>
                        <div className="flex items-center gap-2 mb-6">
                            <button
                                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                className="w-8 h-8 border rounded hover:bg-gray-100"
                            >
                                −
                            </button>
                            <span className="w-8 text-center">{quantity}</span>
                            <button
                                onClick={() => setQuantity(q => q + 1)}
                                className="w-8 h-8 border rounded hover:bg-gray-100"
                            >
                                +
                            </button>
                        </div>
                        <div className="flex gap-4">
                            <button
                                onClick={() => addToCart({ ...product, quantity })}
                                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg transition"
                            >
                                + Keranjang
                            </button>
                            <button
                                onClick={() => isInWishlist(product.id) ? removeFromWishlist(product.id) : addToWishlist(product)}
                                className={`w-12 h-12 rounded-full flex items-center justify-center ${isInWishlist(product.id) ? 'bg-red-100 text-red-600' : 'bg-gray-100'}`}
                            >
                                ❤️
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}