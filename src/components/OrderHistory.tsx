"use client";

import { useEffect, useState } from "react";

type Order = {
    id: number;
    items: any[];
    subtotal: number;
    shipping: number;
    total: number;
    date: string;
};

export default function OrderHistory() {
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        const storedOrders = localStorage.getItem("orders");
        if (storedOrders) {
            setOrders(JSON.parse(storedOrders));
        }
    }, []);

    if (orders.length === 0) {
        return <p className="text-center text-gray-500">No orders yet.</p>;
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold mb-4">Order History</h1>

            {orders.map(order => (
                <div key={order.id} className="bg-white p-6 rounded-xl shadow">
                    <div className="flex justify-between mb-4 text-red-600">
                        <span className="font-semibold">
                            Order #{order.id}
                        </span>
                        <span className="text-gray-500 text-sm">
                            {new Date(order.date).toLocaleDateString()}
                        </span>
                    </div>

                    <div className="space-y-2">
                        {order.items?.map(item => (
                            <div
                                key={item.id}
                                className="flex justify-between text-gray-600"
                            >
                                <span>
                                    {item.title} × {item.quantity}
                                </span>
                                <span>
                                    ${(item.price * item.quantity).toFixed(2)}
                                </span>
                            </div>
                        ))}
                    </div>

                    <hr className="my-4" />

                    <div className="flex justify-between font-bold text-red-600">
                        <span>Total</span>
                        <span>  ${(order.total ?? 0).toFixed(2)}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}
