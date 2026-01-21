import Link from "next/link";
import Image from "next/image";
import Product from "@/components/Product";
import { IoIosStar } from "react-icons/io";
import { HiArrowRight } from "react-icons/hi";
import { categories } from "@/data/categories";
import { useEffect, useRef, useState } from "react";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";
import ProductsScroll from "@/components/ProductsScroll";
import CategoriesScroll from "@/components/CategoriesScroll";

function Index() {
  return (
    <div className="flex flex-col space-y-16 mx-auto p-4 py-10 w-full container">
      <section className="gap-5 grid grid-cols-1 lg:grid-cols-7">
        <div className="flex flex-col gap-5 lg:col-span-2 w-full h-full">
          <Link
            href={categories[1].subcategories[1].href}
            className="relative flex flex-col justify-end items-start gap-5 bg-red-500 p-4 rounded-xl w-full h-full aspect-video lg:aspect-auto overflow-hidden text-white"
          >
            <Image
              src={categories[1].subcategories[1].products[0].images[0]}
              alt="image"
              width={0}
              height={0}
              sizes="100vw"
              className="top-0 right-0 bottom-0 left-0 absolute w-full h-full object-center object-cover hover:scale-110 duration-500"
            />
            <span className="z-10 font-semibold text-xl">
              {categories[1].subcategories[1].name}
            </span>
            <span className="z-10">
              {categories[1].subcategories[1].description}
            </span>
          </Link>
          <Link
            href={categories[1].subcategories[2].href}
            className="relative flex flex-col justify-end items-start bg-red-500 p-4 rounded-xl w-full h-full aspect-video lg:aspect-auto overflow-hidden text-white"
          >
            <Image
              src={categories[1].subcategories[2].products[0].images[0]}
              alt="image"
              width={0}
              height={0}
              sizes="100vw"
              className="top-0 right-0 bottom-0 left-0 absolute w-full h-full object-center object-cover hover:scale-110 duration-500"
            />
            <span className="z-10 font-semibold text-xl">
              {categories[1].subcategories[2].name}{" "}
            </span>
          </Link>
        </div>
        <Link
          href={categories[2].subcategories[1].href}
          className="relative flex flex-col justify-end items-start gap-5 lg:col-span-3 bg-red-500 p-4 rounded-xl w-full aspect-square overflow-hidden text-white"
        >
          <Image
            src={categories[2].subcategories[1].products[1].images[0]}
            alt="image"
            width={0}
            height={0}
            sizes="100vw"
            className="top-0 right-0 bottom-0 left-0 absolute w-full h-full object-center object-cover hover:scale-110 duration-500"
          />
          <span className="z-10 font-semibold text-xl">
            {categories[2].subcategories[1].name}
          </span>
          <span className="z-10">
            {categories[2].subcategories[1].description}
          </span>
        </Link>
        <div className="flex flex-col gap-5 lg:col-span-2 w-full h-full">
          <Link
            href={categories[2].subcategories[2].href}
            className="relative flex flex-col justify-start items-start gap-5 bg-red-500 p-4 rounded-xl w-full h-full aspect-video lg:aspect-auto overflow-hidden text-white"
          >
            <Image
              src={categories[2].subcategories[2].products[0].images[0]}
              alt="image"
              width={0}
              height={0}
              sizes="100vw"
              className="top-0 right-0 bottom-0 left-0 absolute w-full h-full object-center object-cover hover:scale-110 duration-500"
            />
            <span className="z-10 font-semibold text-xl">
              {categories[2].subcategories[2].name}
            </span>
            <span className="z-10">
              {categories[2].subcategories[2].description}
            </span>
          </Link>
          <Link
            href={categories[3].subcategories[0].href}
            className="relative flex flex-col justify-end items-start gap-5 bg-red-500 p-4 rounded-xl w-full h-full aspect-video lg:aspect-auto overflow-hidden text-white"
          >
            <Image
              src={categories[3].subcategories[0].products[1].images[0]}
              alt="image"
              width={0}
              height={0}
              sizes="100vw"
              className="top-0 right-0 bottom-0 left-0 absolute w-full h-full object-center object-cover hover:scale-110 duration-500"
            />
            <span className="z-10 font-semibold text-xl">
              {categories[3].subcategories[0].name}
            </span>
            <span className="z-10">
              {categories[3].subcategories[0].description}
            </span>
          </Link>
        </div>
      </section>
      <section className="flex flex-col space-y-5 w-full">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-primary text-2xl">
            Best Selling Collections
          </h2>
          <Link href={categories[0].href} className="text-primary">
            View All
          </Link>
        </div>
        <CategoriesScroll categories={categories[0].subcategories} />
      </section>
      <section className="flex justify-center items-center space-x-2 bg-primary p-2 w-full text-primary-foreground">
        <span>Rated Excellent</span>
        <div className="flex items-center space-x-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <IoIosStar key={index} size={20} />
          ))}
        </div>
      </section>
      <ProductsScroll
        href={categories[0].subcategories[0].href}
        name={categories[0].subcategories[0].name}
        products={categories[0].subcategories[0].products}
      />
      <ProductsScroll2
        href={categories[1].subcategories[0].href}
        name={categories[1].subcategories[0].name}
        description={categories[1].subcategories[0].description}
        products={categories[1].subcategories[0].products}
      />
      <ProductsScroll
        href={categories[2].subcategories[0].href}
        name={categories[2].subcategories[0].name}
        products={categories[2].subcategories[0].products}
      />
      <section className="gap-10 grid grid-cols-1 lg:grid-cols-3">
        <div className="relative flex flex-col justify-end items-start gap-3 bg-red-500 p-4 rounded w-full h-full aspect-video overflow-hidden text-white">
          <Image
            src={categories[3].subcategories[0].products[0].images[0]}
            alt="image"
            width={0}
            height={0}
            sizes="100vw"
            className="top-0 right-0 bottom-0 left-0 absolute w-full h-full object-center object-cover hover:scale-110 duration-500"
          />
          <span className="z-10 font-semibold text-xl">
            {categories[3].subcategories[0].name}
          </span>
          <span className="z-10">
            {categories[3].subcategories[0].description}
          </span>
          <Link
            href={categories[3].subcategories[0].href}
            className="z-10 bg-card px-4 py-2 rounded-lg w-fit text-primary"
          >
            Shop Now
          </Link>
        </div>
        <div className="relative flex flex-col justify-end items-start gap-3 bg-red-500 p-4 rounded w-full h-full aspect-video overflow-hidden text-white">
          <Image
            src={categories[4].subcategories[0].products[4].images[0]}
            alt="image"
            width={0}
            height={0}
            sizes="100vw"
            className="top-0 right-0 bottom-0 left-0 absolute w-full h-full object-center object-cover hover:scale-110 duration-500"
          />
          <span className="z-10 font-semibold text-xl">
            {categories[4].subcategories[0].name}
          </span>
          <span className="z-10">
            {categories[4].subcategories[0].description}
          </span>
          <Link
            href={categories[4].subcategories[0].href}
            className="z-10 bg-card px-4 py-2 rounded-lg w-fit text-primary"
          >
            Shop Now
          </Link>
        </div>
        <div className="relative flex flex-col justify-end items-start gap-3 bg-red-500 p-4 rounded w-full h-full aspect-video overflow-hidden text-white">
          <Image
            src={categories[4].subcategories[0].products[0].images[0]}
            alt="image"
            width={0}
            height={0}
            sizes="100vw"
            className="top-0 right-0 bottom-0 left-0 absolute w-full h-full object-center object-cover hover:scale-110 duration-500"
          />
          <span className="z-10 font-semibold text-xl">
            {categories[4].subcategories[0].name}
          </span>
          <span className="z-10">
            {categories[4].subcategories[0].description}
          </span>
          <Link
            href={categories[4].subcategories[0].href}
            className="z-10 bg-card px-4 py-2 rounded-lg w-fit text-primary"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  );
}

function ProductsScroll2(props: ProductsCategory) {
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
    <section className="flex lg:flex-row flex-col gap-4 bg-primary p-2 rounded-lg w-full">
      <div className="flex flex-col gap-4 p-4 w-full lg:w-1/3 min-w-1/3">
        <h2 className="font-semibold text-primary-foreground text-2xl">
          {props.name}
        </h2>
        <p>{props.description}</p>
        <Link
          href={props.href}
          className="bg-card px-4 py-2 rounded-lg w-fit text-primary"
        >
          Shop Now
        </Link>
      </div>
      <div
        className="relative px-4 w-full lg:w-2/3"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="top-0 bottom-0 left-0 z-10 absolute bg-linear-to-r from-primary via-primary to-transparent w-10 h-full" />
        <div className="top-0 right-0 lg:right-4 bottom-0 z-10 absolute bg-linear-to-l from-primary via-primary to-transparent w-10 h-full" />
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
          className="w-full overflow-x-auto scroll-smooth"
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
            <div className="flex gap-4 px-4 pb-4">
              {props.products.map((product, index) => (
                <Product key={index} product={product} className="w-60" />
              ))}
            </div>
          </div>
        </div>
        {/* Progress Bar */}
        <div className="flex justify-center mt-4 px-4 w-full">
          <div className="bg-card border border-gray-300 rounded-full w-32 h-1.5 overflow-hidden">
            <div
              className="bg-orange-600 rounded-full h-full transition-all duration-300"
              style={{ width: `${Math.min(scrollProgress + 20, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Index;
