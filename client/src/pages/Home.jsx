import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="animate-in fade-in duration-700">
            {/* Hero Section */}
            <section className="relative h-[80vh] bg-black text-white flex items-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
                    alt="Hero Background"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 italic tracking-tight">
                        DEFINE YOUR <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">PRESENCE.</span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-8 max-w-lg">
                        Curated collection of premium streetwear and formal essentials for the modern man.
                    </p>
                    <Link to="/shop" className="inline-flex items-center px-8 py-4 bg-white text-black font-bold tracking-widest hover:bg-gray-200 transition group">
                        SHOP COLLECTION <ArrowRight className="ml-2 group-hover:translate-x-1 transition" />
                    </Link>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold mb-12 text-center">SHOP BY CATEGORY</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {['STREETWEAR', 'FORMAL', 'ACCESSORIES'].map((cat) => (
                            <div key={cat} className="group relative h-96 overflow-hidden cursor-pointer">
                                <img
                                    src={`https://source.unsplash.com/random/800x600?men-fashion-${cat}`}
                                    alt={cat}
                                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition flex items-center justify-center">
                                    <h3 className="text-2xl font-bold text-white tracking-widest">{cat}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
