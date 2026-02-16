import type { Metadata } from "next";
export const metadata: Metadata = {
    title: "Catedory ",
};

export default function CategoryLayout({
    children,
}: {
    children: React.ReactNode;
    }) {
    return (
        <div className="min-h-screen w-full">
        <div className="flex-1">
            <main className="max-w-7xl mx-auto">
            {children}
            </main>
        </div>
        </div>
    );
}

