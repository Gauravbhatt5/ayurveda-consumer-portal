import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => (
    <nav className="bg-[#FFF7E2] px-8 py-4">
        <div className="flex items-center justify-between">

            <div className="flex items-center gap-2 text-green-800 font-medium">
                <span>📞</span>
                <span>+91 9826352321</span>
            </div>


            <h1 className="text-green-800 text-3xl font-bold tracking-widest">AMRUTAM</h1>


            <div className="flex items-center gap-3">

                <div className="relative">
                    <div className="bg-green-200 rounded-full w-10 h-10 flex items-center justify-center text-green-800">💰</div>
                    <div className="absolute -top-1 -left-1 bg-green-800 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center font-bold">₹2</div>
                </div>

                <div className="relative">
                    <div className="bg-green-200 rounded-full w-10 h-10 flex items-center justify-center text-green-800">🛒</div>
                    <div className="absolute -top-1 -left-1 bg-green-800 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center font-bold">1</div>
                </div>

                <div className="bg-green-200 rounded-full w-10 h-10 flex items-center justify-center text-green-800">🔔</div>

                <div className="bg-green-200 rounded-full w-10 h-10 flex items-center justify-center text-green-800">👤</div>

                <div className="text-gray-700 text-xl cursor-pointer">⬇️</div>
            </div>

        </div>


        <div className="flex justify-center gap-10 mt-4 text-green-800 font-semibold">
            <NavLink
                to="/"
                className={({ isActive }) =>
                    isActive ? "border-b-2 border-green-800 pb-1" : "hover:border-b-2 hover:border-green-300 pb-1"}> Home
            </NavLink>


            <NavLink
                to="/shop"
                className={({ isActive }) =>
                    isActive ? "border-b-2 border-green-800 pb-1" : "hover:border-b-2 hover:border-green-300 pb-1"}> Shop
            </NavLink>

            <NavLink
                to="/forum"
                className={({ isActive }) =>
                    isActive ? "border-b-2 border-green-800 pb-1" : "hover:border-b-2 hover:border-green-300 pb-1"}> Forum
            </NavLink>



        </div>
    </nav>
);

export default Navbar;
