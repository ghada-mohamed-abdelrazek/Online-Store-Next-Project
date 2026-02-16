"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Filter() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    function handleFilter(filter: string) {
        const params = new URLSearchParams(searchParams);

        if (filter === "all") {
            params.delete("price");
        } else {
            params.set("price", filter);
        }

        router.replace(`${pathname}?${params.toString()}`);
    }

    return (
        <div className="flex justify-center mb-8">
            <div className="flex gap-8 rounded-xl bg-gray-100 px-10 py-4 text-lg font-semibold text-gray-600 shadow-sm">
                {["all", "low", "mid", "high"].map((price) => (
                    <button
                        key={price}
                        onClick={() => handleFilter(price)}
                        className="capitalize transition-colors hover:text-[#d00000]"
                    >
                        {price}
                    </button>
                ))}
            </div>
        </div>
    );
}
