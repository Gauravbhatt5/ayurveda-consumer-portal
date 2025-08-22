import React from "react";
import products from "../Data/Products";
import ProductCard from "../Components/Product/ProductCard";
import CategoryFilter from "../Components/Shop/CategoryFilter";
import AppPromoBanner from "../Components/App/AppPromoBanner";
import Footer from "../Components/Shop/Footer";

const Shop = () => (
    <div className="bg-[#FAF6EE] min-h-screen pb-8">

        <div
            className="w-full py-8 bg-[url('/src/assets/Images/image.png')] bg-no-repeat bg-cover bg-center"
        >
            <h1 className="text-3xl font-bold text-center mb-2">Store</h1>
            <div className="flex justify-center mb-4">
                <input
                    className="w-full max-w-xl px-4 py-2 rounded-full border border-black focus:outline-none focus:border-green-500"
                    placeholder="Search for Kuntal Care."
                />
            </div>
            <CategoryFilter />
        </div>


        <div className="max-w-6xl mx-auto mt-8 px-4">
            <h2 className="text-xl font-semibold mb-5">Summer Collection</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>

        <AppPromoBanner />
        <Footer />
    </div>
);

export default Shop;
