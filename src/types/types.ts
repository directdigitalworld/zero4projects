interface IProduct {
  id: string;
  name: string;
  images: string[];
  available: boolean;
  description: string;
  quantity?: number;
}

interface ProductsSubCategoryCategory {
  name: string;
  href: string;
  description?: string;
  products: IProduct[];
}

interface Category {
  name: string;
  href: string;
  subcategories: ProductsSubCategoryCategory[];
}

type ProductsCategory = {
  name: string;
  href: string;
  description?: string;
  products: IProduct[];
};
