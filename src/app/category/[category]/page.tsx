import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import AddToCartButton from "@/components/AddToCartButton";


export const metadata: Metadata = {
    title: "Catedory ",
};
export const dynamic = "force-dynamic";

type Product = {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
};

async function getCategoryProducts(category: string): Promise<Product[]> {
    const res = await fetch(
        `https://dummyjson.com/products/category/${category}`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch category products");
    }

    const data = await res.json();
    return data.products;
}

export default async function CategoryProductsPage({
    params,
}: {
    params: Promise<{ category: string }>;
}) {
    const { category } = await params;
    const products = await getCategoryProducts(category);

    return (
        <div className="p-8">
        <h1 className="text-2xl text-[#d00000] font-bold mb-6 capitalize">
            {category.replace("-", " ")}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
            <div
                key={product.id}
                className="
                bg-white border border-gray-100 rounded-2xl
                shadow-sm transition hover:shadow-xl hover:-translate-y-1
                "
            >
                <Link href={`/product/${product.id}`}>
                <Image
                    src={product.thumbnail}
                    alt={product.title}
                    width={400}
                    height={300}
                    className="w-full  object-cover transition-transform duration-300 group-hover:scale-105"
                />
                </Link>

                <div className="p-6 text-center">
                <h3 className="font-semibold text-lg">
                    {product.title}
                </h3>

                <p className="text-gray-600 mt-2 mb-2">
                    ${product.price}
                </p>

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
            ))}
        </div>
        </div>
    );
}
