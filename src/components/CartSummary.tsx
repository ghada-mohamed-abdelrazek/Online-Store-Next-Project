import HandleCheckout from "./HandleCheckout";

type CartItem = {
  price: number;
  quantity: number;
};

export default function CartSummary({
  cart,
  clearCart,
}: {
  cart: CartItem[];
  clearCart: () => void;
}) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = 10;
  const total = subtotal + shipping;

  return (
    <div className="bg-white p-6 rounded-xl shadow h-fit">
      <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

      <div className="flex justify-between mb-2 text-gray-600">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="flex justify-between mb-2 text-gray-600">
        <span>Shipping</span>
        <span>${shipping.toFixed(2)}</span>
      </div>

      <hr className="my-4" />

      <div className="flex justify-between font-bold text-lg">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <HandleCheckout
        cart={cart}
        subtotal={subtotal}
        shipping={shipping}
        total={total}
        clearCart={clearCart}
      />
    </div>
  );
}
