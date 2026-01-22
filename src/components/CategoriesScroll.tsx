import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";
import { HiArrowRight } from "react-icons/hi";

type Props = {
  categories: ProductsSubCategoryCategory[];
};

function CategoriesScroll(props: Props) {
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
      handleScroll(); // Initial check
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <div className="space-y-4 w-full">
      <div
        className="relative px-4"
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
            <div className="flex gap-4">
              {props.categories.map((category, index) => (
                <Link
                  key={index}
                  href={category.href}
                  className="group flex flex-col items-center space-y-2 w-40 md:w-60 shrink-0"
                >
                  <div className="bg-gray-200 rounded-full w-full aspect-square overflow-hidden transition-transform duration-200">
                    <img
                      src={category.products[0].images[0]}
                      alt={category.name.split(" ")[0]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="group-hover:text-orange-600 text-sm text-center transition-colors">
                      {category.name}
                    </span>
                    <HiArrowRight
                      size={20}
                      className="hidden group-hover:block text-primary duration-300"
                    />
                  </div>
                </Link>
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
    </div>
  );
}

export default CategoriesScroll;
