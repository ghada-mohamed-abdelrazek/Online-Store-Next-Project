import Search from "@/components/Search";
import { Suspense } from "react";
export const dynamic = "force-dynamic";
export default async function SearchPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string }>;
}) {
    const { q } = await searchParams;

    return (
        <div className="px-8 max-w-6xl mx-auto ">
            <h1 className="text-2xl font-bold text-[#d00000] mb-6">
                {q}
            </h1>

            <Suspense fallback={<p>Searching...</p>}>
                <Search query={q ?? ""} />
            </Suspense>
        </div>
    );
}
