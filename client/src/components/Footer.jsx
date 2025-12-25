import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div>
                        <h3 className="text-2xl font-bold mb-6">PERFECT.</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Redefining men's fashion with premium quality and timeless design.
                            Elevate your style today.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6">SHOP</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition">New Arrivals</a></li>
                            <li><a href="#" className="hover:text-white transition">Best Sellers</a></li>
                            <li><a href="#" className="hover:text-white transition">T-Shirts</a></li>
                            <li><a href="#" className="hover:text-white transition">Hoodies</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6">SUPPORT</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition">Order Status</a></li>
                            <li><a href="#" className="hover:text-white transition">Shipping & Returns</a></li>
                            <li><a href="#" className="hover:text-white transition">FAQ</a></li>
                            <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6">NEWSLETTER</h4>
                        <p className="text-gray-400 text-sm mb-4">Subscribe for latest drops and offers.</p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="bg-gray-800 text-white px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-accent"
                            />
                            <button className="bg-white text-black px-4 py-2 font-medium hover:bg-gray-200 transition">
                                JOIN
                            </button>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-gray-600 text-sm">
                    <p>&copy; 2024 Perfect Men's Wear. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
