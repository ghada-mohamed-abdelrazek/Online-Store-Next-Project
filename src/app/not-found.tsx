import Link from "next/link";
import { TbShoppingBagExclamation } from "react-icons/tb";

export default function NotFound() {
    return (
        <div className=" flex items-center justify-center px-6">
        <div className="max-w-lg w-full mt-28 text-center bg-white p-10 rounded-2xl shadow-lg">
            <div className="flex justify-center mb-6">
            <div className="bg-red-100 p-4 rounded-full">
                <TbShoppingBagExclamation className="h-10 w-10 text-[#d00000]" />
            </div>
            </div>

            <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            404
            </h1>
            <p className="text-lg text-gray-600 mb-2">
            Page not found
            </p>
            <p className="text-sm text-gray-500 mb-8">
            The product or page you’re looking for doesn’t exist or has been moved.
            </p>
            <div className="flex  gap-4 justify-center">
            <Link
                href="/"
                className="px-6 py-3 rounded-full bg-[#d00000] text-white font-semibold hover:bg-red-700 transition"
            >
                Go Home
            </Link>
            <Link
                href="/product"
                className="px-6 py-3 rounded-full border border-[#d00000] text-[#d00000] font-semibold hover:bg-gray-100 transition"
            >
                Browse Products
            </Link>
            </div>
        </div>
        </div>
    );
}
