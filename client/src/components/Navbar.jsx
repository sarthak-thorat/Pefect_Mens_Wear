import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, User, Search } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
    const { cartItems } = useContext(CartContext);
    return (
        <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-bold tracking-tighter hover:text-gray-600 transition">
                        PERFECT<span className="text-accent">.</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex space-x-8">
                        <Link to="/" className="text-sm font-medium hover:text-accent transition">HOME</Link>
                        <Link to="/shop" className="text-sm font-medium hover:text-accent transition">SHOP</Link>
                        <Link to="/about" className="text-sm font-medium hover:text-accent transition">ABOUT</Link>
                        <Link to="/track-order" className="text-sm font-medium hover:text-accent transition">TRACK ORDER</Link>
                        <Link to="/contact" className="text-sm font-medium hover:text-accent transition">CONTACT</Link>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center space-x-6">
                        <button className="hover:text-accent transition"><Search size={20} /></button>
                        <Link to="/login" className="hover:text-accent transition"><User size={20} /></Link>
                        <Link to="/cart" className="relative hover:text-accent transition">
                            <ShoppingBag size={20} />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>
                        <button className="md:hidden hover:text-accent transition"><Menu size={20} /></button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
