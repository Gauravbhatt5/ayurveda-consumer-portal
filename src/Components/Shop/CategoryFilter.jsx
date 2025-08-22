import React from "react";

const categories = [
    { icon: "💧", label: "All" },
    { icon: "💇‍♀️", label: "Hair" },
    { icon: "🌸", label: "Skin" },
    { icon: "🍽️", label: "Digestion" },
    { icon: "💪", label: "Bones" },
    { icon: "🛡️", label: "Immunity" },
    { icon: "➕", label: "More" },
];

const CategoryFilter = () => (
    <div className="flex gap-4 overflow-x-auto py-3 items-center justify-center">
        {categories.map((cat, idx) => (
            <button
                key={idx}
                className="flex flex-col items-center px-3 py-2 bg-white rounded-full shadow hover:shadow-lg focus:outline-none text-sm whitespace-nowrap"
            >
                <span className="text-xl">{cat.icon}</span>
                <span className="mt-1">{cat.label}</span>
            </button>
        ))}
    </div>
);

export default CategoryFilter;
