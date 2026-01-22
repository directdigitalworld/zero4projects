import cn from "@/utils/cn";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { categories } from "@/data/categories";
import { HiOutlineShoppingCart } from "react-icons/hi";
import Dropdown, { DropdownItem } from "../ui/DropDown";
import usePersistedStore from "@/stores/PersistedStore";
import { BiChevronDown, BiChevronLeft, BiSearch } from "react-icons/bi";
import SearchModal from "../Search";

type Link = {
  name: string;
  href: string;
  submenu?: Link[];
};

function TopNav() {
  const { cart } = usePersistedStore();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [selectedLinks, setSelectedLinks] = useState<
    ProductsSubCategoryCategory[]
  >([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  return (
    <nav className="z-50 flex flex-col w-full">
      <div className="flex bg-card py-5">
        <div className="flex justify-between items-center space-x-10 mx-auto px-4 container">
          <div className="flex items-center space-x-7">
            <button
              className="lg:hidden flex flex-col space-y-2 w-7 lg:w-10 cursor-pointer"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              <hr
                className={cn(
                  "bg-foreground border-2 border-foreground rounded-full duration-300",
                  showMobileMenu && "rotate-45 translate-y-3",
                )}
              />
              <hr
                className={cn(
                  "bg-foreground border-2 border-foreground rounded-full duration-300",
                  showMobileMenu && "opacity-0",
                )}
              />
              <hr
                className={cn(
                  "bg-foreground border-2 border-foreground rounded-full duration-300",
                  showMobileMenu && "-rotate-45 -translate-y-3",
                )}
              />
            </button>
            <Image
              src={"/logo/logo.svg"}
              alt="image"
              width={0}
              height={0}
              sizes="100vw"
              className="rounded-md w-16 md:w-20 h-fit"
            />
          </div>
          <div className="hidden md:flex flex-1 max-w-2xl">
            <div className="flex bg-card border border-gray-300 rounded-lg w-full overflow-hidden">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onClick={() => setIsSearchOpen(true)}
                className="flex-1 px-4 py-2 rounded-l outline-none text-gray-800"
              />
              <Dropdown
                align="right"
                trigger={
                  <button className="hidden lg:flex items-center space-x-2 px-4 py-2 border-gray-300 border-l text-gray-800 cursor-pointer">
                    <span>{selectedCategory || "All categories"}</span>
                    <BiChevronDown size={20} />
                  </button>
                }
                classnames={{
                  dropdown: "bg-card border-gray-300",
                }}
              >
                <DropdownItem className="hover:bg-gray-200">
                  All categories
                </DropdownItem>
                {categories.map((link, index) => (
                  <DropdownItem
                    key={index}
                    onClick={() => {
                      setSelectedCategory(link.name);
                    }}
                    className="hover:bg-gray-200"
                  >
                    {link.name}
                  </DropdownItem>
                ))}
              </Dropdown>
              <button
                onClick={() => setIsSearchOpen(true)}
                className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-r text-white"
              >
                <BiSearch size={20} />
              </button>
            </div>
          </div>
          <Link
            href="/cart"
            className="relative flex items-center space-x-2"
            id="cart-icon"
          >
            <span className="-top-2 -left-2 absolute flex justify-center items-center bg-primary rounded-full w-4 h-4 text-primary-foreground text-xs">
              {cart.length}
            </span>
            <HiOutlineShoppingCart size={24} />
            <span className="font-semibold text-lg">Cart</span>
          </Link>
        </div>
      </div>
      <div className="hidden lg:block bg-card shadow-black/10 shadow-md px-4 border-gray-300 border-b text-black">
        <div className="flex flex-wrap justify-center items-center space-x-5 mx-auto container">
          <Link href={"/"} className="flex space-x-2">
            <span>Home</span>
          </Link>
          {categories.map((link, index) => (
            <div className="group relative px-4 py-5 min-w-fit">
              <Link href={link.href} key={index} className="flex space-x-2">
                <span>{link.name}</span>
                {link.subcategories && (
                  <BiChevronDown className="w-5 h-5 group-hover:rotate-180 duration-300" />
                )}
              </Link>
              {link.subcategories && (
                <div className="group hidden group-hover:block top-full left-0 z-50 absolute">
                  <div className="-top-2.5 left-6 z-10 absolute">
                    <div className="border-r-10 border-r-transparent border-b-10 border-b-gray-300/70 border-l-10 border-l-transparent w-0 h-0">
                      <div className="top-px left-0 absolute border-r-10 border-r-transparent border-b-10 border-b-white border-l-10 border-l-transparent w-0 h-0"></div>
                    </div>
                  </div>
                  <div className="bg-white shadow-md border border-gray-300/70 rounded-md min-w-60 max-h-96 overflow-hidden overflow-y-auto">
                    {link.subcategories.map((submenu, index) => (
                      <Link
                        href={submenu.href}
                        key={index}
                        className="block hover:bg-gray-100 px-4 py-2 text-gray-700 text-sm"
                      >
                        {submenu.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="lg:hidden top-24 md:top-28 right-0 bottom-0 left-0 z-50 absolute">
        {showMobileMenu && (
          <div className="relative flex flex-col space-y-2 bg-white shadow-md py-5 border border-gray-300/70 min-w-60 h-[calc(100vh-6rem)] md:h-[calc(100vh-7rem)] overflow-hidden overflow-y-auto">
            <Link
              href={"/"}
              onClick={() => setShowMobileMenu(false)}
              className="flex justify-between items-center gap-4 hover:bg-gray-100 px-4 py-2 text-gray-700 text-sm"
            >
              <span>Home</span>
            </Link>

            {categories.map((link, index) => (
              <Link
                href={link.subcategories ? "#" : link.href}
                key={index}
                onClick={() => {
                  if (link.subcategories) {
                    setActiveTab(1);
                    setSelectedLinks(link.subcategories);
                  }
                }}
                className="flex justify-between items-center gap-4 hover:bg-gray-100 px-4 py-2 text-gray-700 text-sm"
              >
                <span>{link.name}</span>
                {link.subcategories && (
                  <BiChevronDown className="w-5 h-5 -rotate-90 duration-300" />
                )}
              </Link>
            ))}
            <div
              className={cn(
                "top-0 right-0 bottom-0 left-0 absolute bg-card translate-x-full duration-500",
                activeTab === 1 && "translate-x-0",
              )}
            >
              <button
                className="flex items-center space-x-3 p-4 border-gray-300 border-b w-full cursor-pointer"
                onClick={() => setActiveTab(0)}
              >
                <BiChevronLeft size={20} />
                <span>Back</span>
              </button>
              {selectedLinks?.map((submenu, index) => (
                <Link
                  href={submenu.href}
                  key={index}
                  onClick={() => setShowMobileMenu(false)}
                  className="block hover:bg-gray-100 px-6 py-4 text-gray-700 text-sm"
                >
                  {submenu.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        selectedCategory={selectedCategory}
      />
    </nav>
  );
}

export default TopNav;
