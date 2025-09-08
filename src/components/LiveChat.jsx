// src/components/LiveChat.jsx
import { useState } from 'react';
import { gsap } from 'gsap';

export default function LiveChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState(['Halo, butuh bantuan?']);

    const toggleChat = () => {
        setIsOpen(!isOpen);
    };

    const sendMessage = (e) => {
        e.preventDefault();
        const input = e.target.message;
        if (input.value.trim()) {
            setMessages([...messages, `Anda: ${input.value}`]);
            input.value = '';
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {!isOpen ? (
                <button
                    onClick={toggleChat}
                    className="bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition transform hover:scale-110 animate-bounce"
                >
                    💬
                </button>
            ) : (
                <div className="bg-white w-80 h-96 border rounded-lg shadow-xl flex flex-col">
                    <div className="p-4 bg-indigo-600 text-white rounded-t-lg flex justify-between items-center">
                        <h3 className="font-semibold">Live Chat</h3>
                        <button onClick={toggleChat} className="text-lg">×</button>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto">
                        {messages.map((msg, i) => (
                            <p key={i} className="text-sm mb-2 p-2 bg-gray-100 rounded">{msg}</p>
                        ))}
                    </div>
                    <form onSubmit={sendMessage} className="p-2 border-t">
                        <input
                            name="message"
                            type="text"
                            placeholder="Ketik pesan..."
                            className="w-full px-3 py-2 border rounded text-sm"
                        />
                    </form>
                </div>
            )}
        </div>
    );
}