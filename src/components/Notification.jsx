// src/components/Notification.jsx
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Notification({ message, type = 'success' }) {
    const ref = useRef();

    useEffect(() => {
        if (!ref.current) return;

        // Animasi muncul dari atas
        gsap.fromTo(
            ref.current,
            { y: -50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
        );

        // Hilang setelah 3 detik
        const timer = setTimeout(() => {
            gsap.to(ref.current, {
                y: -50,
                opacity: 0,
                duration: 0.5,
                ease: 'power2.in',
                onComplete: () => {
                    if (ref.current && ref.current.parentNode) {
                        ref.current.parentNode.removeChild(ref.current);
                    }
                },
            });
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    const bgColor = type === 'success' ? 'bg-green-600' : 'bg-red-600';
    const textColor = type === 'success' ? 'text-white' : 'text-white';

    return (
        <div
            ref={ref}
            className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${bgColor} ${textColor} flex items-center gap-2 text-sm`}
        >
            <span>{message}</span>
        </div>
    );
}