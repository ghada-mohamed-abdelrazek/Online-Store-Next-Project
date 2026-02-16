"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";

export default function SearchInput() {
  const router = useRouter();
  const [value, setValue] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    router.push(`/search?q=${value}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="relative w-full max-w-sm "
    >
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search products..."
        className="w-full h-8 pl-4 pr-10 rounded-lg border border-gray-300 focus:outline-none focus:border-[#D00000]"
      />

      <button
        type="submit"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D00000]"
      >
        <FaSearch />
      </button>
    </form>
  );
}
