// src/components/FilterBar.jsx
import { useState } from 'react';

export default function FilterBar({ onFilter, onSort }) {
    const [category, setCategory] = useState('');
    const [priceRange, setPriceRange] = useState('');
    const [sort, setSort] = useState('terbaru');

    const applyFilters = () => {
        onFilter({ category, priceRange });
        onSort(sort);
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
            <div className="flex flex-wrap gap-4 items-center">
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="px-4 py-2 border rounded"
                >
                    <option value="">Semua Kategori</option>
                    <option>Elektronik</option>
                    <option>Fashion</option>
                    <option>Rumah</option>
                </select>

                <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="px-4 py-2 border rounded"
                >
                    <option value="">Semua Harga</option>
                    <option value="0-1jt">Di bawah 1 juta</option>
                    <option value="1jt-5jt">1 - 5 juta</option>
                    <option value="5jt+">Di atas 5 juta</option>
                </select>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="ml-auto px-4 py-2 border rounded"
                >
                    <option value="terbaru">Terbaru</option>
                    <option value="termurah">Harga Termurah</option>
                    <option value="terlaris">Terlaris</option>
                </select>

                <button
                    onClick={applyFilters}
                    className="bg-indigo-600 text-white px-6 py-2 rounded"
                >
                    Terapkan
                </button>
            </div>
        </div>
    );
}