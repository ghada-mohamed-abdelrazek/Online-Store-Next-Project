"use client";

import { useEffect, useState } from "react";
import { FaOpencart } from "react-icons/fa";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

type CartItem = Product & {
  quantity: number;
};

export default function AddToCartButton({
  product,
}: {
  product: Product;
}) {
  const [quantity, setQuantity] = useState(0);

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (!storedCart) return;

    const cart: CartItem[] = JSON.parse(storedCart);
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setQuantity(existing.quantity);
    }
  }, [product.id]);

  const updateCart = (newQuantity: number) => {
    const storedCart = localStorage.getItem("cart");
    const cart: CartItem[] = storedCart ? JSON.parse(storedCart) : [];

    const index = cart.findIndex((item) => item.id === product.id);

    if (index !== -1) {
      if (newQuantity === 0) {
        cart.splice(index, 1);
      } else {
        cart[index].quantity = newQuantity;
      }
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    setQuantity(newQuantity);
  };

  if (quantity === 0) {
    return (
      <button
        onClick={() => updateCart(1)}
        className=" flex items-center justify-center text-white bg-[#d00000]
        rounded-lg px-10 py-2.5 text-sm font-bold
        hover:bg-red-900 transition"
      >
        Add To Cart
        <FaOpencart size={20} className="mx-2" />
      </button>
    );
  }

  return (
    <div className="flex items-center justify-center  gap-10  text-white bg-[#d00000]
        rounded-lg  py-2.5 font-semibold text-lg
        hover:bg-red-900 transition">
      <button
        onClick={() => updateCart(Math.max(0, quantity - 1))}
      >
        -
      </button>

      <span className="font-semibold text-lg">{quantity}</span>

      <button
        onClick={() => updateCart(quantity + 1)}
      >
        +
      </button>
    </div>
  );
}
