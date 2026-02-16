"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import AddToCartButton from "./AddToCartButton";
import Link from "next/link";

async function fetchFeatured() {
    const res = await fetch("https://dummyjson.com/products?limit=5");
    return res.json();
}

export default function FeaturedProducts() {
    const { data, isLoading } = useQuery({
        queryKey: ["featured"],
        queryFn: fetchFeatured,
    });

    if (isLoading)   return (
    <div className="h-screen flex justify-center items-center">
        <div className='animate-spin rounded-full h-32 w-32 border-b'></div>
    </div>
  )

    return (
        <div className="px-8 mt-6">
            <div className="flex flex-row justify-between">
            <h2 className="text-2xl font-bold mb-6 text-[#D00000]">Featured Products</h2>
                <Link  href="/product">
            <h6 className="underline text-[#D00000] font-semibold">see More</h6>
                </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {data.products.map((product: any) => (
                    <div
                        key={product.id}
                        className="bg-white p-4 rounded-xl shadow"
                    >
                        <Image
                            src={product.thumbnail}
                            alt={product.title}
                            width={200}
                            height={200}
                            className="w-full object-cover"
                        />

                        <h3 className="mt-3 font-semibold">{product.title}</h3>

                        <p className="text-gray-600">${product.price}</p>

                        <AddToCartButton product={product} />
                    </div>
                ))}
            </div>
        </div>
    );
}
