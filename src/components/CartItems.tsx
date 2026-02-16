"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { FaPlus, FaMinus, FaOpencart } from "react-icons/fa";
import { useCart } from "@/hooks/useCart";
import CartSummary from "./CartSummary";
import HandleCheckout from "./HandleCheckout";

type CartItem = {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
    quantity: number;
};

export default function CartItems() {
      const { cart, updateCart } = useCart();


    const increaseQty = (id: number) => {
        updateCart(
            cart.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decreaseQty = (id: number) => {
        updateCart(
            cart
                .map(item =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    };

    const removeItem = (id: number) => {
        updateCart(cart.filter(item => item.id !== id));
    };

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-gray-500">
                <FaOpencart size={180} />
                <p className="mt-4 text-lg">Your cart is empty</p>
            </div>
        );
    }
    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const shipping = 10;
    const total = subtotal + shipping;
    return (
        <div className="grid grid-row-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
                {cart.map(item => (
                    <div
                        key={item.id}
                        className="flex gap-4 bg-white p-4 rounded-xl shadow-sm items-center"
                    >
                        <Image
                            src={item.thumbnail}
                            alt={item.title}
                            width={90}
                            height={80}
                            className="object-cover rounded-lg"
                        />

                        <div className="flex-1">
                            <h3 className="font-semibold">{item.title}</h3>
                            <p className="text-gray-600">
                                ${item.price} × {item.quantity}
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => decreaseQty(item.id)}
                                disabled={item.quantity === 1}
                                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-40"
                            >
                                <FaMinus size={12} />
                            </button>

                            <span className="font-semibold w-6 text-center">
                                {item.quantity}
                            </span>

                            <button
                                onClick={() => increaseQty(item.id)}
                                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200"
                            >
                                <FaPlus size={12} />
                            </button>
                        </div>

                        <button
                            onClick={() => removeItem(item.id)}
                            className="text-red-600 hover:scale-110 transition"
                        >
                            <RiDeleteBin6Fill size={24} />
                        </button>
                    </div>
                ))}
            </div>
        <CartSummary cart={cart}   clearCart={() => updateCart([])}/>

        </div>
    );
}
