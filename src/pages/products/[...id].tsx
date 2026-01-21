import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Product from "@/components/Product";
import { usePathname } from "next/navigation";
import { categories } from "@/data/categories";

function Products() {
  const router = useRouter();
  const id = router.query.id;
  const pathName = usePathname();
  const [selectedCategory, setSelectedCategory] =
    useState<ProductsSubCategoryCategory | null>(null);

  useEffect(() => {
    if (id && router.isReady) {
      categories.forEach((category) => {
        if (category.subcategories.some((cat) => cat.href === pathName)) {
          const ctx = category.subcategories.find(
            (cat) => cat.href === pathName,
          );
          if (ctx) {
            setSelectedCategory(ctx);
          }
        }
      });
    }
  }, [router.isReady, id]);

  return (
    <section className="mx-auto p-4 container">
      <section className="flex flex-col space-y-5 p-4 rounded-xl">
        <h2 className="font-semibold text-primary text-2xl">
          {selectedCategory?.name} Products
        </h2>
        <div className="gap-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {selectedCategory?.products.map((product, index) => (
            <Product key={index} product={product} />
          ))}
        </div>
      </section>
    </section>
  );
}

export default Products;
