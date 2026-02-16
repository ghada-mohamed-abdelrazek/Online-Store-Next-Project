"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

export default function Search({ query }: { query: string }) {
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const fetchResults = async () => {
      setLoading(true);
      const res = await fetch(
        `https://dummyjson.com/products/search?q=${query}`
      );
      const data = await res.json();
      setResults(data.products);
      setLoading(false);
    };

    fetchResults();
  }, [query]);

  if (!query) {
    return <p className="text-gray-500">Start typing to search</p>;
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  if (results.length === 0) {
    return <div className="h-130"><p>No results found</p></div> ;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {results.map(product => (
        <div
          key={product.id}
          className="bg-white rounded-xl shadow hover:shadow-lg"
        >
          <Link href={`/product/${product.id}`}>
            <Image
              src={product.thumbnail}
              alt={product.title}
              width={200}
              height={200}
              className="w-full object-cover rounded-t-xl"
            />
          </Link>

          <div className="p-4 text-center">
            <h3 className="font-semibold">{product.title}</h3>
            <p className="text-gray-600">${product.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
