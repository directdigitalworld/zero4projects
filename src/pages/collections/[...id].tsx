import CategoriesScroll from "@/components/CategoriesScroll";
import Product from "@/components/Product";
import { categories } from "@/data/categories";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

function Collections() {
  const router = useRouter();
  const id = router.query.id;
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );

  useEffect(() => {
    if (id && router.isReady) {
      const category = categories.find((c) =>
        c.href.includes(typeof id === "string" ? id : id[0]),
      );
      if (category) {
        setSelectedCategory(category);
      }
    }
  }, [router.isReady, id]);

  return (
    <div className="flex flex-col space-y-10 mx-auto p-4 pt-10 container">
      <section className="flex flex-col space-y-10">
        <h2 className="font-semibold text-primary text-2xl">
          Choose {selectedCategory?.name}
        </h2>
        {selectedCategory && (
          <CategoriesScroll categories={selectedCategory.subcategories} />
        )}
      </section>
      <section className="flex flex-col space-y-5 p-4 rounded-xl">
        <h2 className="font-semibold text-primary text-2xl">
          {selectedCategory?.name} Products
        </h2>
        <div className="gap-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {selectedCategory?.subcategories.map((subcategory, index) =>
            subcategory.products.map((product, i) => (
              <Product key={index + i} product={product} />
            )),
          )}
        </div>
      </section>
    </div>
  );
}

export default Collections;
