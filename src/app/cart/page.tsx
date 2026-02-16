import CartItems from "@/components/CartItems";
import CartSkeleton from "@/components/CartSkeleton";
import { Metadata } from "next";
import { Suspense } from "react";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Cart",
};

export default function CartPage() {
    return (
        <div className="px-8">
        <Suspense fallback={<CartSkeleton />}>
        <CartItems/>
        </Suspense>
        </div>
    );
}
