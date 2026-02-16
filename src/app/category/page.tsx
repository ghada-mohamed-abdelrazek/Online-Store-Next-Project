import Image from "next/image";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
};

type CategoryCard = {
  name: string;
  image: string;
};

async function getCategories(): Promise<CategoryCard[]> {
  const res = await fetch(
    "https://dummyjson.com/products?limit=300",
    { cache: "no-store" }
  );

  const data = await res.json();
  const products: Product[] = data.products;

  const categoryMap = new Map<string, string>();

  products.forEach((product) => {
    if (!categoryMap.has(product.category)) {
      categoryMap.set(product.category, product.thumbnail);
    }
  });

  return Array.from(categoryMap.entries()).map(
    ([name, image]) => ({ name, image })
  );
}


export default async function CategoryPage() {
  const categories = await getCategories();
  return (
    <div className="">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={`/category/${cat.name}`}
            className="
              group bg-white rounded-2xl overflow-hidden
              shadow-sm transition hover:shadow-xl
            "
          >
            <Image
              src={cat.image}
              alt={cat.name}
              width={400}
              height={300}
              className="w-full  object-cover transition-transform duration-300 group-hover:scale-105"
            />

            <div className="p-4 text-center">
              <h2 className="text-lg font-semibold capitalize">
                {cat.name.replace("-", " ")}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
