import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { Trash2, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cartItems, removeFromCart, clearCart } = useContext(CartContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    const [customer, setCustomer] = useState({
        name: '',
        email: '',
        address: '',
        phone: ''
    });

    const handleOrder = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const orderData = {
                orderItems: cartItems.map(item => ({
                    name: item.name,
                    qty: item.qty,
                    image: item.image,
                    price: item.price,
                    product: item._id
                })),
                customerDetails: customer,
                totalPrice: total
            };

            const response = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });

            if (response.ok) {
                const data = await response.json();
                clearCart();
                navigate(`/track-order?id=${data._id}`);
            } else {
                alert('Order failed!');
            }
        } catch (error) {
            console.error(error);
            alert('Network error');
        }
        setLoading(false);
    };

    if (cartItems.length === 0) {
        return (
            <div className="py-20 text-center">
                <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
                <Link to="/shop" className="text-accent underline">Go shopping</Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Items */}
            <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center"><ShoppingBag className="mr-2" /> Shopping Bag</h2>
                <div className="space-y-6">
                    {cartItems.map(item => (
                        <div key={item._id} className="flex gap-4 border-b pb-4">
                            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
                            <div className="flex-1">
                                <h3 className="font-bold">{item.name}</h3>
                                <p className="text-sm text-gray-500">{item.category}</p>
                                <div className="flex justify-between items-center mt-2">
                                    <span className="font-semibold">₹{item.price} x {item.qty}</span>
                                    <button onClick={() => removeFromCart(item._id)} className="text-red-500 hover:text-red-700">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-6 text-xl font-bold text-right">
                    Total: ₹{total}
                </div>
            </div>

            {/* Checkout Form */}
            <div className="bg-gray-50 p-8 rounded-xl h-fit">
                <h2 className="text-2xl font-bold mb-6">Details</h2>
                <form onSubmit={handleOrder} className="space-y-4">
                    <input
                        required
                        className="w-full p-3 border rounded"
                        placeholder="Full Name"
                        value={customer.name}
                        onChange={e => setCustomer({ ...customer, name: e.target.value })}
                    />
                    <input
                        required
                        type="email"
                        className="w-full p-3 border rounded"
                        placeholder="Email Address"
                        value={customer.email}
                        onChange={e => setCustomer({ ...customer, email: e.target.value })}
                    />
                    <input
                        required
                        className="w-full p-3 border rounded"
                        placeholder="Phone Number"
                        value={customer.phone}
                        onChange={e => setCustomer({ ...customer, phone: e.target.value })}
                    />
                    <textarea
                        required
                        className="w-full p-3 border rounded"
                        placeholder="Shipping Address"
                        rows="3"
                        value={customer.address}
                        onChange={e => setCustomer({ ...customer, address: e.target.value })}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-black text-white py-4 font-bold rounded hover:bg-gray-800 transition disabled:bg-gray-400"
                    >
                        {loading ? 'PROCESSING...' : 'PLACE ORDER (COD)'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Cart;
