"use client";

import { useState, useEffect } from "react";
import { FaHeart } from "react-icons/fa";

interface Props {
    product: {
        id: number;
        title: string;
        price: number;
        thumbnail: string;
    };
}

export default function WishlistButton({ product }: Props) {
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem("wishlist");
        if (!stored) return;

        const wishlist = JSON.parse(stored);
        const exists = wishlist.find((item: any) => item.id === product.id);

        if (exists) setSaved(true);
    }, [product.id]);

    const handleWishlist = () => {
        const stored = localStorage.getItem("wishlist");
        let wishlist = stored ? JSON.parse(stored) : [];

        const exists = wishlist.find((item: any) => item.id === product.id);

        if (exists) {
            wishlist = wishlist.filter((item: any) => item.id !== product.id);
            setSaved(false);
        } else {
            wishlist.push(product);
            setSaved(true);
        }

        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    };

    return (
        <button
            onClick={handleWishlist}
            className={`mt-2 flex items-center gap-2 text-sm transition 
      ${saved ? "text-red-600" : "text-gray-500 hover:text-red-600"}`}
        >
            <FaHeart />
        </button>
    );
}
