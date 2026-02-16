"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";

export type CartItem = {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
    quantity: number;
};

export function useCart() {
    const queryClient = useQueryClient();

    const { data: cart = [] } = useQuery<CartItem[]>({
        queryKey: ["cart"],
        queryFn: () => {
            if (typeof window === "undefined") return [];
            const stored = localStorage.getItem("cart");
            return stored ? JSON.parse(stored) : [];
        },
    });

    const updateCart = (updated: CartItem[]) => {
        localStorage.setItem("cart", JSON.stringify(updated));
        queryClient.setQueryData(["cart"], updated);
    };

    return { cart, updateCart };
}
