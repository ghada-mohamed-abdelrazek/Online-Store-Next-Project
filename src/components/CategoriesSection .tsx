import Image from "next/image";
import Link from "next/link";

async function getCategories() {
    const res = await fetch("https://dummyjson.com/products?limit=150");
    const data = await res.json();
    return data.products;
}

export default async function CategoriesSection() {
    const products = await getCategories();

    const uniqueCategories = [
        ...new Set(products.map((p: any) => p.category)),
    ];

    return (
        <div className="px-8">
            <div className="flex flex-row justify-between">
                <h2 className="text-2xl font-bold mb-6 text-[#D00000]">Categories</h2>
                <Link href="/category">
                    <h6 className="underline text-[#D00000] font-semibold">see More</h6>
                </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {uniqueCategories.slice(0, 4).map((cat) => (
                    <Link
                        key={cat}
                        href={`/category/${cat}`}
                        className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
                    >
                        {cat}
                    </Link>
                ))}
            </div>
        </div>
    );
}
