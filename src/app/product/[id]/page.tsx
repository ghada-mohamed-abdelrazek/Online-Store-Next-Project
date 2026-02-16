import ProductDetailsClient from "@/components/ProductDetails";

export default async function ProductDetail({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    return (
        <div className="p-8 max-w-xl mx-auto">
            <ProductDetailsClient id={id} />
        </div>
    );
}
