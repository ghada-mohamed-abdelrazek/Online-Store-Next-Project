'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";

type LinkPathProps = {
    name: React.ReactNode;
    path: string;
};

export default function LinkPath({ name, path }: LinkPathProps) {
    const pathname = usePathname();

    return (
        <Link
            href={path}
            className={
                pathname === path
                    ? "text-[#d00000] font-bold"
                    : "font-bold hover:text-[#d00000] transition"
            }
        >
            {name}
        </Link>
    );
}
