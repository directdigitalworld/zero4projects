import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";
import Product from "./Product";

function ProductsScroll(props: ProductsCategory) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      const maxScroll = scrollWidth - clientWidth;
      const progress = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
      setScrollProgress(progress);

      // Update arrow visibility
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < maxScroll - 1);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      const newScrollLeft =
        direction === "left"
          ? scrollContainerRef.current.scrollLeft - scrollAmount
          : scrollContainerRef.current.scrollLeft + scrollAmount;

      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      handleScroll();
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <section className="flex flex-col space-y-4 w-full">
      <div className="flex justify-between items-center gap-4">
        <h2 className="font-semibold text-primary text-2xl">{props.name}</h2>
        <Link href={props.href} className="text-primary">
          View All
        </Link>
      </div>
      <div
        className="relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Left Arrow */}
        {isHovered && canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="top-1/2 left-0 z-10 absolute bg-white hover:bg-gray-100 opacity-0 shadow-lg p-3 rounded-full transition-all -translate-y-1/2 animate-fadeIn duration-200"
            style={{
              animation: "fadeIn 0.2s ease-in forwards",
              marginLeft: "8px",
            }}
            aria-label="Scroll left"
          >
            <BiChevronLeft size={24} className="text-gray-700" />
          </button>
        )}

        {/* Right Arrow */}
        {isHovered && canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="top-1/2 right-0 z-10 absolute bg-white hover:bg-gray-100 opacity-0 shadow-lg p-3 rounded-full transition-all -translate-y-1/2 animate-fadeIn duration-200"
            style={{
              animation: "fadeIn 0.2s ease-in forwards",
              marginRight: "8px",
            }}
            aria-label="Scroll right"
          >
            <BiChevronRight size={24} className="text-gray-700" />
          </button>
        )}

        {/* Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="overflow-x-auto scroll-smooth"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <style>{`
            .overflow-x-auto::-webkit-scrollbar {
              display: none;
            }
            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateY(-50%) scale(0.9);
              }
              to {
                opacity: 1;
                transform: translateY(-50%) scale(1);
              }
            }
          `}</style>

          <div className="space-y-4" style={{ width: "max-content" }}>
            <div className="flex gap-4 pb-4">
              {props.products.map((product, index) => (
                <Product key={index} product={product} className="w-60" />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="flex justify-center mt-4 px-4 w-full">
        <div className="bg-card rounded-full w-32 h-1 overflow-hidden">
          <div
            className="bg-orange-600 rounded-full h-full transition-all duration-300"
            style={{ width: `${Math.min(scrollProgress + 20, 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}

export default ProductsScroll;
