import React from "react";


const ProductCard = ({ product }) => (
    <div className="bg-white rounded-xl shadow-lg p-5 flex flex-col items-center hover:scale-105 transition">
        <img src={product.image} alt={product.name} className="h-32 w-auto object-contain mb-3 rounded" />
        <h3 className="font-semibold text-center mb-1">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-1">{product.size}</p>
        <div className="flex items-center mb-2">
            <span className="text-yellow-500 font-medium">{product.rating}★</span>
            <span className="text-gray-400 ml-1">({product.reviews})</span>
        </div>
        <div className="font-bold text-green-700 text-lg mb-2">₹{product.price}</div>
        <button className="bg-green-700 px-4 py-1 text-white rounded-full shadow hover:bg-green-800 transition-all">
            +
        </button>
    </div>
);

export default ProductCard;
