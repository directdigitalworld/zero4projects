import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { BiX, BiSearch } from "react-icons/bi";
import { categories } from "@/data/categories";
import { HiOutlineShoppingCart } from "react-icons/hi";
import usePersistedStore from "@/stores/PersistedStore";
import { useClickOutside } from "@/hooks/useOutsideClick";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  selectedCategory: string;
};

function SearchModal(props: Props) {
  const divRef = useRef<HTMLDivElement>(null);
  const { isOpen, onClose, selectedCategory } = props;
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);

  useClickOutside(divRef, () => {
    onClose();
  });

  // Search function
  const searchProducts = () => {
    if (!searchQuery.trim()) return [];

    const results: any[] = [];
    const query = searchQuery.toLowerCase();

    categories.forEach((category) => {
      if (
        selectedCategory &&
        selectedCategory !== "All categories" &&
        category.name !== selectedCategory
      ) {
        return;
      }

      category.subcategories?.forEach((subcategory) => {
        subcategory.products?.forEach((product) => {
          // Search in product name and description
          if (
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
          ) {
            results.push({
              ...product,
              categoryName: category.name,
              subcategoryName: subcategory.name,
            });
          }
        });
      });
    });

    return results;
  };

  const searchResults = searchProducts();

  const handleAddToCart = (product: IProduct) => {
    usePersistedStore.setState((state) => {
      if (state.cart.find((item) => item.id === product.id)) {
        state.cart.map((item) => {
          if (item.id === product.id) {
            if (!item.quantity) {
              item.quantity = 1;
            } else {
              item.quantity += 1;
            }
          }
        });
      } else {
        state.cart.push({ ...product, quantity: 1 });
      }
    });
    toast.success("Product added to cart");
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item: any) => total + item.quantity, 0);
  };

  if (!isOpen) return null;

  console.log(searchResults);

  return (
    <div className="z-50 fixed inset-0 flex justify-center items-start bg-black/20 backdrop-blur-lg p-4 overflow-y-auto">
      <div
        ref={divRef}
        className="bg-white shadow-xl my-8 rounded-lg w-full max-w-4xl"
      >
        <div className="top-0 z-10 sticky flex justify-between items-center bg-white p-4 border-b rounded-t-lg">
          <h2 className="font-semibold text-xl">
            Search Products
            {selectedCategory && selectedCategory !== "" && (
              <span className="ml-2 text-gray-600 text-sm">
                in {selectedCategory}
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            className="hover:bg-gray-100 p-2 rounded-full transition-colors"
          >
            <BiX size={24} />
          </button>
        </div>

        <div className="p-4 border-b">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary w-full"
              autoFocus
            />
            <BiSearch
              className="top-1/2 right-4 absolute text-gray-400 -translate-y-1/2 transform"
              size={24}
            />
          </div>
        </div>

        <div className="p-4 max-h-96 overflow-y-auto">
          {!searchQuery.trim() ? (
            <div className="py-12 text-gray-500 text-center">
              <BiSearch size={48} className="opacity-50 mx-auto mb-4" />
              <p>Start typing to search for products</p>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="py-12 text-gray-500 text-center">
              <p>No products found for "{searchQuery}"</p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="mb-4 text-gray-600 text-sm">
                Found {searchResults.length} product
                {searchResults.length !== 1 ? "s" : ""}
              </p>
              {searchResults.map((product) => (
                <div
                  key={product.id}
                  className="hover:shadow-md p-4 border border-gray-200 rounded-lg transition-shadow"
                >
                  <div className="flex gap-4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="rounded-md w-24 h-24 object-cover shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <div className="flex-1">
                          <h3 className="mb-1 font-semibold text-gray-900">
                            {product.name}
                          </h3>
                          <p className="text-gray-500 text-xs">
                            {product.categoryName} → {product.subcategoryName}
                          </p>
                        </div>
                        {product.available && (
                          <span className="bg-green-100 px-2 py-1 rounded-full text-green-800 text-xs whitespace-nowrap">
                            Available
                          </span>
                        )}
                      </div>
                      <p className="mb-3 text-gray-600 text-sm line-clamp-2">
                        {product.description}
                      </p>
                      {product.available && (
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md font-medium text-white text-sm transition-colors"
                        >
                          <HiOutlineShoppingCart size={18} />
                          Add to Cart
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="bg-gray-50 p-4 border-t rounded-b-lg">
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-700 text-sm">
                Cart: {getCartItemCount()} item
                {getCartItemCount() !== 1 ? "s" : ""}
              </span>
              <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md font-medium text-white text-sm transition-colors">
                View Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchModal;
