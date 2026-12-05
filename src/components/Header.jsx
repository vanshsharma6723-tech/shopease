import {
  ShoppingBag,
  Shirt,
  Smartphone,
  Laptop,
  SprayCan,
  LampDesk,
  Tv,
  Baby,
  Sandwich,
  CarFront,
  Dumbbell,
  Armchair,
  BookOpen,
  Bike,
  UserRound,
  Crown,
  Package,
  Heart,
  Store,
  Gift,
  Bell,
  Headset,
  Megaphone,
  Download,
} from "lucide-react";

import { categories } from "../data/products";

const iconMap = {
  ShoppingBag,
  Shirt,
  Smartphone,
  Laptop,
  SprayCan,
  LampDesk,
  Tv,
  Baby,
  Sandwich,
  CarFront,
  Dumbbell,
  Armchair,
  BookOpen,
  Bike,
};

export default function Header({
  query,
  setQuery,
  category,
  setCategory,
  cartCount,
  wishlistCount,
  goTo,
}) {
  const loginMenu = [
    { name: "My Profile", icon: UserRound },
    { name: "ShopEase Plus Zone", icon: Crown },
    { name: "Orders", icon: Package },
    { name: "Wishlist", icon: Heart },
    { name: "Become a Seller", icon: Store },
    { name: "Rewards", icon: Gift },
    { name: "Gift Cards", icon: Gift },
    { name: "Notification Preferences", icon: Bell },
    { name: "24x7 Customer Care", icon: Headset },
    { name: "Advertise", icon: Megaphone },
    { name: "Download App", icon: Download },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      {/* TOP ROW */}
      <div className="mx-auto max-w-[1200px] px-4">

        <div className="flex h-[65px] items-center justify-between">

          <button onClick={() => goTo("home")} className="text-left">
            <h1 className="text-2xl font-extrabold italic text-[#2874f0]">
              ShopEase<span className="text-orange-500">.</span>
            </h1>

            <p className="text-[10px] font-bold tracking-wide text-gray-500">
              EXPLORE MORE. SHOP MORE.
            </p>
          </button>

          <button className="hidden items-center gap-2 text-sm md:flex">
            📍
            <span className="font-semibold text-gray-800">
              Location not set
            </span>
            <span className="font-semibold text-[#2874f0]">
              Select delivery location
            </span>
            <span>›</span>
          </button>

        </div>

        {/* SEARCH ROW */}
        <div className="flex h-[58px] items-center gap-4">

          <div className="flex h-11 flex-1 items-center rounded-xl border-2 border-[#2874f0] px-4">

            <span className="mr-3 text-2xl text-gray-400">⌕</span>

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for Products, Brands and More"
              className="w-full text-sm outline-none"
            />

          </div>

          {/* LOGIN DROPDOWN */}
          <div className="group relative hidden sm:block">

            <button
              className="flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-gray-800 transition group-hover:bg-[#2874f0] group-hover:text-white"
            >
              ♙ Login
              <span className="transition-transform duration-200 group-hover:rotate-180">
                ⌄
              </span>
            </button>

            {/* DROPDOWN */}
            <div className="invisible absolute right-0 top-full z-[100] mt-2 w-[290px] translate-y-2 rounded-lg bg-white opacity-0 shadow-xl ring-1 ring-black/5 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

              {/* NEW CUSTOMER */}
              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">

                <span className="text-sm font-medium text-gray-800">
                  New Customer?
                </span>

                <button className="text-sm font-bold text-[#2874f0] hover:underline">
                  Sign Up
                </button>

              </div>

              {/* MENU ITEMS */}
              <div className="py-2">

                {loginMenu.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={index}
                      onClick={() => {
                        if (item.name === "Wishlist") {
                          goTo("wishlist");
                        }
                      }}
                      className="flex w-full items-center gap-4 px-5 py-3 text-left text-sm text-gray-700 transition hover:bg-gray-50 hover:text-[#2874f0]"
                    >

                      <Icon
                        size={19}
                        strokeWidth={1.7}
                        className="shrink-0 text-gray-600"
                      />

                      <span>{item.name}</span>

                      {item.name === "Wishlist" && wishlistCount > 0 && (
                        <span className="ml-auto text-xs text-gray-500">
                          {wishlistCount}
                        </span>
                      )}

                    </button>
                  );
                })}

              </div>

            </div>

          </div>
          {/* MORE DROPDOWN */}
          <div className="group relative hidden sm:block">

            <button className="flex items-center gap-1 px-3 py-2 text-sm text-gray-700">
              More
              <span className="transition-transform group-hover:rotate-180">
                ⌄
              </span>
            </button>

            <div className="invisible absolute right-0 top-full z-[100] mt-2 w-[260px] translate-y-2 rounded-lg bg-white py-2 opacity-0 shadow-xl ring-1 ring-black/5 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

              {[
                { name: "Become a Seller", icon: Store },
                { name: "Notification Settings", icon: Bell },
                { name: "24×7 Customer Care", icon: Headset },
                { name: "Advertise on ShopEase", icon: Megaphone },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <button
                    key={index}
                    className="flex w-full items-center gap-4 px-5 py-3 text-left text-sm text-gray-700 transition hover:bg-gray-50 hover:text-[#2874f0]"
                  >
                    <Icon size={19} strokeWidth={1.7} />
                    {item.name}
                  </button>
                );
              })}

            </div>

          </div>

          {/* CART */}
          <button
            onClick={() => goTo("cart")}
            className="flex items-center gap-2 text-sm text-gray-700"
          >
            🛒 Cart

            <span className="rounded-full bg-yellow-400 px-1.5 text-xs font-bold">
              {cartCount}
            </span>
          </button>

        </div>
      </div>

      {/* CATEGORY ICON NAVIGATION */}
      <div className="mt-2 border-y border-gray-200 bg-white">

        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 overflow-x-auto px-4">

          {categories.map((item) => {
            const Icon = iconMap[item.icon];

            const active =
              item.filter === category &&
              (item.filter !== "All" || category === "All");

            return (
              <button
                key={item.name}
                onClick={() => {
                  setCategory(item.filter);
                  goTo("home");
                }}
                className={`relative flex min-w-[65px] shrink-0 flex-col items-center gap-1 py-3 text-xs transition ${active
                    ? "font-bold text-gray-900"
                    : "font-medium text-gray-800 hover:text-[#2874f0]"
                  }`}
              >

                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${active ? "bg-blue-100" : "bg-white"
                    }`}
                >
                  <Icon
                    size={25}
                    strokeWidth={1.6}
                    className="text-gray-700"
                  />
                </div>

                <span className="max-w-[75px] truncate whitespace-nowrap">
                  {item.name}
                </span>

                {active && (
                  <span className="absolute bottom-0 h-[3px] w-full rounded-full bg-[#2874f0]" />
                )}

              </button>
            );
          })}

        </div>
      </div>

    </header>
  );
}