import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import WishlistButton from "@/components/WishlistButton";
import Filter from "@/components/Filter";
import ProductDescription from "@/components/ProductDescription";
export const revalidate = 30;

type Product = {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
};

async function getProducts(): Promise<Product[]> {
  const res = await fetch(
    "https://dummyjson.com/products?limit=100",
    { next: { revalidate } }
  );

  const data = await res.json();
  return data.products;
}

function filterByPrice(products: Product[], price: string) {
  if (price === "all") return products;

  switch (price) {
    case "low":
      return products.filter(p => p.price < 50);
    case "mid":
      return products.filter(p => p.price >= 50 && p.price <= 200);
    case "high":
      return products.filter(p => p.price > 200);
    default:
      return products;
  }
}

function sortProducts(products: Product[], sort?: string) {
  if (!sort) return products;

  switch (sort) {
    case "price-asc":
      return [...products].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...products].sort((a, b) => b.price - a.price);
    case "name":
      return [...products].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    default:
      return products;
  }
}

export default async function ProductPage({
  searchParams,
}: {
  searchParams: Promise<{ price?: string; sort?: string }>;
}) {
  const { price, sort } = await searchParams;

  const filteredValue = price ?? "all";

  const products = await getProducts();
  const filtered = filterByPrice(products, filteredValue);
  const finalProducts = sortProducts(filtered, sort);

  return (
    <div className="space-y-6">

      <Filter />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {finalProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 relative"
          >

            <div className="absolute top-3 right-3">
              <WishlistButton
                product={{
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  thumbnail: product.thumbnail,
                }}
              />
            </div>

            <Link href={`/product/${product.id}`}>
              <Image
                src={product.thumbnail}
                alt={product.title}
                width={300}
                height={150}
                className="w-full h-48 object-fill rounded-t-2xl"
              />
            </Link>

            <div className="p-5 text-center space-y-2">
              <h3 className="font-semibold text-lg">
                {product.title}
              </h3>

              <ProductDescription text={product.description}/>

              <p className="font-semibold text-[#D00000]">
                ${product.price}
              </p>

              <AddToCartButton
                product={{
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  thumbnail: product.thumbnail,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
