import React from 'react';

// Menu data - Meeru ikkada items marchukovachu
const menuItems = [
    { id: 1, name: "Avakaya Pickle", price: "₹250", desc: "Authentic spicy mango pickle", image: "https://images.unsplash.com/photo-1621941320397-643d6b38c03d?w=400" },
    { id: 2, name: "Besan Laddu", price: "₹300", desc: "Handmade sweets with pure ghee", image: "https://images.unsplash.com/photo-1542310197-234e4e39333a?w=400" },
    { id: 3, name: "Gongura Pickle", price: "₹220", desc: "Traditional spicy sorrel leaves", image: "https://images.unsplash.com/photo-1582281227227-7055c7475aa4?w=400" }
];

function App() {
    const WHATSAPP_NUMBER = "911234567890"; // Mee mobile number ikkada ivvandi

    const handleOrder = (name) => {
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Hi Amma's Kitchen, I want to order ${name}`, '_blank');
    };

    return (
        <div className="font-sans text-gray-900">
            {/* 1. Navbar */}
            <nav className="flex justify-between items-center p-6 bg-white shadow-md sticky top-0 z-50">
                <h1 className="text-2xl font-bold text-orange-600">Amma's Kitchen</h1>
                <div className="space-x-6 hidden md:flex">
                    <a href="#menu" className="hover:text-orange-500 font-medium">Menu</a>
                    <a href="#about" className="hover:text-orange-500 font-medium">About</a>
                    <button onClick={() => handleOrder('General Inquiry')} className="bg-orange-600 text-white px-5 py-2 rounded-lg hover:bg-orange-700">Contact Us</button>
                </div>
            </nav>

            {/* 2. Hero Section */}
            <section className="bg-orange-50 py-20 px-6 text-center">
                <h2 className="text-5xl font-extrabold text-gray-800 leading-tight">Taste the Love of <br/><span className="text-orange-600">Homemade Food</span></h2>
                <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">No preservatives, no chemicals. Only authentic recipes passed down through generations.</p>
                <a href="#menu" className="mt-8 inline-block bg-orange-600 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg hover:bg-orange-700 transition">Explore Our Menu</a>
            </section>

            {/* 3. Menu Section */}
            <section id="menu" className="py-20 px-6 max-w-6xl mx-auto">
                <h3 className="text-3xl font-bold text-center mb-12">Popular Delights</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {menuItems.map((item) => (
                        <div key={item.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition duration-300">
                            <img src={item.image} alt={item.name} className="w-full h-56 object-cover" />
                            <div className="p-6">
                                <div className="flex justify-between items-center">
                                    <h4 className="text-xl font-bold">{item.name}</h4>
                                    <span className="text-orange-600 font-bold">{item.price}</span>
                                </div>
                                <p className="mt-2 text-gray-500 text-sm">{item.desc}</p>
                                <button
                                    onClick={() => handleOrder(item.name)}
                                    className="mt-6 w-full border-2 border-orange-600 text-orange-600 py-2 rounded-lg font-bold hover:bg-orange-600 hover:text-white transition"
                                >
                                    Order on WhatsApp
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Footer */}
            <footer className="bg-gray-800 text-white py-12 px-6 text-center">
                <h4 className="text-xl font-bold">Amma's Kitchen</h4>
                <p className="mt-2 text-gray-400">100% Pure & Traditional Homemade Food Products.</p>
                <div className="mt-6 border-t border-gray-700 pt-6 text-sm text-gray-500">
                    © 2026 Amma's Kitchen. All rights reserved.
                </div>
            </footer>
        </div>
    );
}

export default App;