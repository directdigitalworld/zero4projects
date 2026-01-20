import cn from "@/utils/cn";
import { useState } from "react";
import toast from "react-hot-toast";
import FlyingToCart from "./ui/FlyingToCart";
import usePersistedStore from "@/stores/PersistedStore";

interface Props {
  className?: string;
  product: IProduct;
}

function Product(props: Props) {
  const [showFlyingToCart, setShowFlyingToCart] = useState(false);

  const handleAddToCart = () => {
    setShowFlyingToCart(true);
    usePersistedStore.setState((state) => {
      if (state.cart.find((item) => item.id === props.product.id)) {
        state.cart.map((item) => {
          if (item.id === props.product.id) {
            if (!item.quantity) {
              item.quantity = 1;
            } else {
              item.quantity += 1;
            }
          }
        });
      } else {
        state.cart.push({ ...props.product, quantity: 1 });
      }
    });
    toast.success("Product added to cart");
    setTimeout(() => {
      setShowFlyingToCart(false);
    }, 1000);
  };

  return (
    <div
      className={cn(
        "relative flex flex-col space-y-4 bg-card shadow-black/30 shadow-lg border border-gray-300/20 rounded-xl w-full overflow-hidden",
        props.className,
      )}
    >
      <img
        src={props.product.images[0]}
        alt={props.product.name}
        className="w-full aspect-square"
      />
      <div className="flex flex-col justify-between space-y-5 p-4 h-full">
        <div className="flex flex-col space-y-5">
          <h2 className="font-semibold text-lg">{props.product.name}</h2>
          <p className="text-gray-600 text-sm">{props.product.description}</p>
        </div>
        {props.product.available && (
          <span className="top-4 left-0 absolute bg-primary px-6 py-2 rounded-r-full text-primary-foreground text-xs">
            Available
          </span>
        )}
        {props.product.available && (
          <button
            onClick={handleAddToCart}
            className="bg-primary hover:bg-primary/80 px-6 py-2 rounded-full text-white hover:scale-3d duration-500 cursor-pointer"
          >
            Add to cart
          </button>
        )}
      </div>
      <FlyingToCart
        productImage={props.product.images[0]}
        buttonId={"addToCart" + props.product.name}
      />
    </div>
  );
}

export default Product;
