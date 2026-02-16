"use client";

import Link from "next/link";
import { FiAlertTriangle, FiRefreshCcw , } from "react-icons/fi";

interface Props {
    error: Error;
    reset: () => void;
}

export default function ErrorPage({ error, reset }: Props) {
    return (
        <div className="h-140 flex items-center justify-center px-6">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-10 text-center">
                <div className="flex justify-center mb-6">
                    <div className="bg-red-100 p-4 rounded-full">
                        <FiAlertTriangle className="h-10 w-10 text-[#d00000]" />
                    </div>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    Oops! Something went wrong
                </h1>
                <p className="text-gray-600 mb-6">
                    We ran into a problem while loading this page.
                    Please try again or continue shopping.
                </p>
                {process.env.NODE_ENV === "development" && (
                    <p className="text-sm text-red-600 mb-6 truncate">
                        {error.message}
                    </p>
                )}
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={reset}
                        className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#d00000]  text-white font-semibold hover:bg-red-700 transition"
                    >
                        <FiRefreshCcw size={18} />
                        Try Again
                    </button>
                    <Link
                        href="/"
                        className="flex items-center gap-2 px-5 py-3 rounded-full border border-[#d00000]  text-[#d00000]  font-semibold hover:bg-gray-100 transition"
                    >
                        Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
