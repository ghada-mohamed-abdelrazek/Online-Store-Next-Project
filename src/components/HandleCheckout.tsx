"use client";

import { useRouter } from "next/navigation";

export default function HandleCheckout({
    cart,
    subtotal,
    shipping,
    total,
    clearCart,
}: any) {
    const router = useRouter();

    const handleCheckout = () => {
        const storedOrders = localStorage.getItem("orders");
        const orders = storedOrders ? JSON.parse(storedOrders) : [];

        const newOrder = {
            id: Date.now(),
            items: cart,
            subtotal,
            shipping,
            total,
            date: new Date().toISOString(),
        };

        orders.push(newOrder);

        localStorage.setItem("orders", JSON.stringify(orders));
        localStorage.removeItem("cart");
        clearCart();

        router.push("/orders");
    };

    return (
        <button
            onClick={handleCheckout}
            className="w-full mt-6 bg-[#E7000B] text-white py-3 rounded-lg hover:bg-red-800 transition"
        >
            Checkout
        </button>
    );
}
