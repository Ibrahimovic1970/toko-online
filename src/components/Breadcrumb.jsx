// src/components/Breadcrumb.jsx
export default function Breadcrumb({ items }) {
    return (
        <nav className="text-sm text-gray-500 mb-6">
            {items.map((item, i) => (
                <span key={i}>
                    {i < items.length - 1 ? (
                        <>
                            <span className="hover:text-indigo-600 cursor-pointer">{item}</span>
                            <span className="mx-2">›</span>
                        </>
                    ) : (
                        <span className="font-medium text-gray-800">{item}</span>
                    )}
                </span>
            ))}
        </nav>
    );
}