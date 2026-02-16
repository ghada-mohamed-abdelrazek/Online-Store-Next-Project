import OrderHistory from "@/components/OrderHistory";

export const metadata = {
    title: "Order History",
};

export default function OrdersPage() {
    return (
        <div className="p-8">
            <OrderHistory />
        </div>
    );
}

