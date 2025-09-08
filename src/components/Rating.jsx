// src/components/Rating.jsx
export default function Rating({ value, max = 5, size = 'sm' }) {
    const stars = Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < value ? 'text-yellow-400' : 'text-gray-300'}>
            ★
        </span>
    ));

    const textSize = size === 'lg' ? 'text-lg' : 'text-sm';
    return <div className={`flex ${textSize}`}>{stars}</div>;
}