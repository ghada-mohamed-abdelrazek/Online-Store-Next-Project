"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

interface Props {
    image?: string | null;
}

export default function UserMenu({ image }: Props) {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            <button onClick={() => setOpen(!open)}>
                <Image
                    src={image || "/avatar.png"}
                    alt="avatar"
                    width={50}
                    height={50}
                    className="rounded-full cursor-pointer border"
                />
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-xl py-2 z-50">
                    <Link
                        href="/profile"
                        className="block px-4 py-2 hover:bg-gray-100 text-sm"
                    >
                        Profile
                    </Link>
                    <Link
                        href="/wishlist"
                        className="block px-4 py-2 hover:bg-gray-100 text-sm"
                    >
                        Wishlist
                    </Link>
                    <Link
                        href="/orders"
                        className="block px-4 py-2 hover:bg-gray-100 text-sm"
                    >
                        Orders
                    </Link>
                    <button
                        onClick={() => signOut()}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-600"
                    >
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
}
