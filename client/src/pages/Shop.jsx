import React, { useState, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Filter } from 'lucide-react';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/products');
                const data = await res.json();
                setProducts(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching products:', error);
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="py-20 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl font-bold mb-2">COLLECTION</h2>
                        <p className="text-gray-500">Premium quality essentials.</p>
                    </div>
                    <div className="flex space-x-4">
                        <button className="flex items-center text-sm font-medium hover:text-accent"><Filter size={16} className="mr-2" /> Filter</button>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-20 text-gray-400">Loading products...</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <div key={product._id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
                                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                    />
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="absolute bottom-4 right-4 bg-black text-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition hover:bg-zinc-800"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                                    </button>
                                </div>
                                <div className="p-4">
                                    <p className="text-xs text-gray-500 mb-1">{product.category}</p>
                                    <h3 className="font-bold text-lg mb-2 truncate">{product.name}</h3>
                                    <div className="flex justify-between items-center">
                                        <p className="text-accent font-semibold">₹{product.price}</p>
                                        <span className={`text-xs ${product.inStock ? 'text-green-500' : 'text-red-500'}`}>
                                            {product.inStock ? 'In Stock' : 'Sold Out'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Shop;
