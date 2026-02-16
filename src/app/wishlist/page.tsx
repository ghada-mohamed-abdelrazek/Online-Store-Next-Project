"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<any[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("wishlist");
    if (stored) setWishlist(JSON.parse(stored));
  }, []);

  if (wishlist.length === 0) {
    return <p className="text-center mt-20">Wishlist is empty</p>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {wishlist.map(item => (
        <div key={item.id} className="bg-white p-4 rounded-xl shadow">
          <Link href={`/product/${item.id}`}>
          <Image
            src={item.thumbnail}
            alt={item.title}
            width={200}
            height={200}
            className="rounded-lg"
          />
          <h3 className="mt-2 font-semibold">{item.title}</h3>
          <p>${item.price}</p>
          </Link>
        </div>
      ))}
    </div>
  );
}
