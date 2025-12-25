import React, { useState, useEffect } from 'react';
import { Package } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

const TrackOrder = () => {
    const [searchParams] = useSearchParams();
    const [orderId, setOrderId] = useState(searchParams.get('id') || '');
    const [status, setStatus] = useState(null);
    const [error, setError] = useState('');

    const handleTrack = async (e) => {
        if (e) e.preventDefault();
        if (!orderId) return;

        try {
            setError('');
            setStatus(null);
            const res = await fetch(`http://localhost:5000/api/orders/${orderId}`);
            if (!res.ok) throw new Error('Order not found');

            const data = await res.json();
            setStatus(data);
        } catch (err) {
            setError('Order not found. Please check the ID.');
        }
    };

    // Auto-track if ID is in URL
    useEffect(() => {
        if (searchParams.get('id')) {
            handleTrack();
        }
    }, [searchParams]);

    return (
        <div className="py-20 min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 px-4">
            <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full">
                <div className="text-center mb-8">
                    <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Package size={32} className="text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold">Track Your Order</h2>
                    <p className="text-gray-500 text-sm mt-2">Enter your order ID to see the current status</p>
                </div>

                <form onSubmit={handleTrack} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Order ID (e.g., 65f...)"
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black"
                    />
                    <button
                        type="submit"
                        className="w-full bg-black text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition"
                    >
                        TRACK ORDER
                    </button>
                </form>

                {error && <p className="text-red-500 text-center mt-4 text-sm">{error}</p>}

                {status && (
                    <div className="mt-8 pt-8 border-t border-gray-100 animate-in fade-in slide-in-from-bottom-4">
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-bold">Status:</span>
                            <span className="text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full text-sm">
                                {status.status}
                            </span>
                        </div>
                        <div className="text-sm text-gray-500 space-y-2">
                            <p><span className="font-semibold">Order ID:</span> {status._id}</p>
                            <p><span className="font-semibold">Placed on:</span> {new Date(status.createdAt).toLocaleDateString()}</p>
                            <p><span className="font-semibold">Total:</span> ₹{status.totalPrice}</p>
                            <div className="border-t border-dashed pt-2 mt-2">
                                <p className="font-semibold mb-1">Items:</p>
                                <ul className="list-disc pl-5">
                                    {status.orderItems.map(item => (
                                        <li key={item._id}>{item.qty}x {item.name}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TrackOrder;
