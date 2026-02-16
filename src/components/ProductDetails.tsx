"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import AddToCartButton from "./AddToCartButton";

type Product = {
    id: number;
    title: string;
    description: string;
    price: number;
    thumbnail: string;
};

async function fetchProduct(id: string): Promise<Product> {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    return res.json();
}

export default function ProductDetails({ id }: { id: string }) {
    const { data: product, isLoading } = useQuery({
        queryKey: ["product", id],
        queryFn: () => fetchProduct(id),
    });


    if (isLoading) return <p>Loading...</p>;
    if (!product) return <p>Product not found</p>;

    return (
        <div className="bg-white rounded-3xl p-6 shadow-lg">

            <Image
                src={product.thumbnail}
                alt={product.title}
                width={400}
                height={300}
                className="w-full object-cover rounded-xl"
            />

            <h1 className="text-3xl font-bold mt-6 text-center">
                {product.title}
            </h1>

            <p className="mt-4 text-gray-600 text-center">
                {product.description}
            </p>

            <div className="flex justify-between items-center mt-6">
                <p className="text-xl font-semibold">
                    $ {product.price}
                </p>
            </div>

            <div className="mt-6">
                <AddToCartButton
                    product={{
                        id: product.id,
                        title: product.title,
                        price: product.price,
                        thumbnail: product.thumbnail,
                    }}
                />
            </div>

        </div>
    );
}
