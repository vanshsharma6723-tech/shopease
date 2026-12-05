import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

// ==========================================
// PROMOTIONAL SLIDER DATA
// ==========================================

const promoSlides = [
  {
    brand: "ShopEase Electronics",
    title: "Upgrade Your Entertainment",
    subtitle: "Headphones, speakers and more",
    offer: "UP TO 50% OFF",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
    bg: "from-[#261047] to-[#8b277c]",
  },
  {
    brand: "ShopEase Fashion",
    title: "Style That Speaks",
    subtitle: "Find your everyday favourites",
    offer: "STARTING AT ₹499",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    bg: "from-[#f5d9b9] to-[#e7a77d]",
  },
  {
    brand: "ShopEase Lifestyle",
    title: "Make Every Day Better",
    subtitle: "Explore products for your home",
    offer: "GREAT DEALS INSIDE",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900",
    bg: "from-[#b9e4ed] to-[#d9e8f5]",
  },
];

// ==========================================
// PROMOTIONAL SLIDER COMPONENT
// ==========================================

function PromoSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % promoSlides.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  function previous() {
    setActive((current) =>
      current === 0 ? promoSlides.length - 1 : current - 1
    );
  }

  function next() {
    setActive((current) => (current + 1) % promoSlides.length);
  }

  return (
    <section className="relative overflow-hidden">
      <div className="overflow-hidden">
        <div
          className="flex gap-5 transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${active * 40}%)`,
          }}
        >
          {[...promoSlides, ...promoSlides].map((slide, index) => (
            <div
              key={index}
              className={`relative flex h-[170px] min-w-[85%] items-center overflow-hidden rounded-2xl bg-gradient-to-r ${slide.bg} p-5 sm:h-[225px] sm:min-w-[46%] lg:min-w-[38%]`}
            >
              <div className="relative z-10 max-w-[60%]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-white/80 sm:text-xs">
                  {slide.brand}
                </p>

                <h2 className="mt-3 text-lg font-extrabold leading-tight text-white sm:text-2xl">
                  {slide.title}
                </h2>

                <p className="mt-2 text-xs text-white/90 sm:text-sm">
                  {slide.subtitle}
                </p>

                <span className="mt-4 inline-block rounded bg-yellow-400 px-3 py-1.5 text-[10px] font-extrabold text-gray-900 sm:text-xs">
                  {slide.offer}
                </span>
              </div>

              <img
                src={slide.image}
                alt={slide.title}
                className="absolute right-2 h-[85%] w-[43%] object-contain sm:right-5"
              />

              <span className="absolute bottom-2 right-3 rounded bg-black/20 px-2 py-1 text-[9px] font-bold text-white">
                AD
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Previous Button */}
      <button
        onClick={previous}
        aria-label="Previous slide"
        className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow-md"
      >
        ‹
      </button>

      {/* Next Button */}
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow-md"
      >
        ›
      </button>

      {/* Slider Dots */}
      <div className="mt-3 flex justify-center gap-2">
        {promoSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all ${active === index
              ? "w-6 bg-[#2874f0]"
              : "w-2 bg-gray-300"
              }`}
          />
        ))}
      </div>
    </section>
  );
}

const suggestedPerfumes = [
  {
    id: "perfume-1",
    name: "THE MAN COMPANY Black Perfume Eau de Toilette - 50 ml",
    category: "Beauty",
    price: 306,
    oldPrice: 1299,
    rating: 3.9,
    badge: "Deal",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/perfume/q/m/1/50-black-perfume-eau-de-toilette-the-man-company-men-original-imahsjgsnqghywrc.jpeg?q=70",
    description: "THE MAN COMPANY Black Perfume Eau de Toilette - 50 ml",
  },
  {
    id: "perfume-2",
    name: "THE MAN COMPANY Iconic Perfumes, Black and Blanc EDT - 3 x 50ml",
    category: "Beauty",
    price: 431,
    oldPrice: 2700,
    rating: 4,
    badge: "Deal",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/perfume/p/n/l/150-iconic-perfumes-black-and-blanc-edt-3-x-50ml-long-lasting-resized-original-imahh2j9cykny5hq.jpeg?q=70",
    description: "THE MAN COMPANY Iconic Perfumes Black and Blanc EDT combo.",
  },
  {
    id: "perfume-3",
    name: "BEARDO Whisky Smoke EDP Perfume",
    category: "Beauty",
    price: 423,
    oldPrice: 1200,
    rating: 4.3,
    badge: "Bestseller",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/perfume/t/x/y/-original-imahs3z2ead5gpfk.jpeg?q=70",
    description: "BEARDO Whisky Smoke EDP Perfume.",
  },
  {
    id: "perfume-4",
    name: "BELLAVITA CEO MAN perfume & WHITE OUD perfume combo",
    category: "Beauty",
    price: 199,
    oldPrice: 748,
    rating: 4.3,
    badge: "Deal",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/combo-kit/k/t/l/ceo-man-perfume-white-oud-perfume-combo-citrus-woody-notes-long-original-imahy9dgwssurvef.jpeg?q=70",
    description: "BELLAVITA CEO MAN and WHITE OUD perfume combo.",
  },
  {
    id: "perfume-5",
    name: "VUNAQ White London Perfume 60ml Long Lasting Premium Fragrance",
    category: "Beauty",
    price: 179,
    oldPrice: 999,
    rating: 4,
    badge: "Deal",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/perfume/c/u/k/60-white-london-perfume-60ml-long-lasting-premium-fragrance-for-original-imahr3b2yskjxtth.jpeg?q=70",
    description: "VUNAQ White London Perfume 60ml.",
  },
  {
    id: "perfume-6",
    name: "BELLAVITA DEVIL Perfume for Men & Women",
    category: "Beauty",
    price: 449,
    oldPrice: 899,
    rating: 4.1,
    badge: "Deal",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/perfume/u/5/g/100-devil-perfume-for-men-women-with-spicy-woody-notes-long-original-imahce5ujfwqdnus.jpeg?q=70",
    description: "BELLAVITA DEVIL Perfume with Spicy & Woody Notes.",
  },
];

// ==========================================
// TOP VALUE DEALS DATA
// ==========================================

const topValueDeals = [
  {
    id: 1,
    name: "Wall Decorations",
    price: "₹128",
    image:
      "https://rukminim2.flixcart.com/fk-p-flap/1580/2380/image/db62ee339a47b598.jpg?q=60",
  },
  {
    id: 2,
    name: "Zeb County 20W",
    price: "₹1,199",
    image:
      "https://rukminim2.flixcart.com/fk-p-flap/1580/2380/image/98c452063449564c.jpg?q=60",
  },
  {
    id: 3,
    name: "Evofox PS5",
    price: "₹1,749",
    image:
      "https://rukminim2.flixcart.com/fk-p-flap/1580/2380/image/bc624cc7ea448d8c.jpg?q=60",
  },
];

// ==========================================
// TOP VALUE DEALS COMPONENT
// ==========================================

function TopValueDeals() {
  function nextSlide() {
    const slider = document.getElementById("top-value-slider");

    if (slider) {
      const card = slider.querySelector(".top-value-card");

      slider.scrollBy({
        left: card ? card.offsetWidth + 20 : 300,
        behavior: "smooth",
      });
    }
  }

  return (
    <section className="overflow-hidden rounded-xl bg-gradient-to-b from-[#ff8c32] via-[#ffb36b] to-[#fff0df] p-4 sm:p-6">

      {/* Heading */}
      <div className="mb-6 flex items-center justify-between">

        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          Top Value Deals
        </h2>

        <button
          onClick={nextSlide}
          aria-label="Next deals"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-2xl font-bold text-orange-600 shadow-lg transition hover:scale-105"
        >
          →
        </button>

      </div>

      {/* Product Slider */}
      <div
        id="top-value-slider"
        className="flex gap-5 overflow-x-auto scroll-smooth pb-3"
        style={{ scrollbarWidth: "none" }}
      >

        {[...topValueDeals, ...topValueDeals].map((item, index) => (

          <div
            key={`${item.id}-${index}`}
            className="top-value-card min-w-[95%] shrink-0 sm:min-w-[calc(50%-10px)] lg:min-w-[calc(33.333%-14px)]"
          >

            {/* Large Product Image */}
            <div className="overflow-hidden rounded-xl bg-white">

              <img
                src={item.image}
                alt={item.name}
                className="h-[400px] w-full object-contain sm:h-[470px] lg:h-[500px]"
              />

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

// ==========================================
// HOMEPAGE COMPONENT
// ==========================================

export default function HomePage({
  search,
  category,
  setCategory,
  onAdd,
  onOpen,
  wishlist,
  toggleWish,
}) {
  // Filter Products
  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  // Select Category
  function selectCategory(value) {
    setCategory(value);

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  // Product Card
  function renderProduct(product) {
    return (
      <ProductCard
        key={product.id}
        product={product}
        onAdd={() => onAdd(product)}
        onOpen={() => onOpen(product)}
        wished={wishlist.includes(product.id)}
        onWish={() => toggleWish(product.id)}
      />
    );
  }

  return (
    <main className="min-h-screen bg-[#f1f3f6]">
      <div className="mx-auto max-w-[1200px] space-y-5 px-3 py-4 sm:px-5">

        {/* ================================== */}
        {/* PROMOTIONAL SLIDER */}
        {/* ================================== */}

        {!search && category === "All" && <PromoSlider />}

        {/* PROMOTIONAL CARDS */}

        {!search && category === "All" && (
          <section className="flex gap-5 overflow-x-auto pb-2 sm:gap-6">

            {[
              {
                image: "https://rukminim2.flixcart.com/fk-p-flap/480/640/image/f81e0b2af9562528.png?q=60",
                category: "Beauty",
              },
              {
                image: "https://rukminim2.flixcart.com/fk-p-flap/480/640/image/2c81ab4bd684baec.png?q=60",
                category: "Fashion",
              },
              {
                image: "https://rukminim2.flixcart.com/fk-p-flap/480/640/image/b45a47cfaf63cec9.png?q=60",
                category: "Beauty",
              },
            ].map((item, index) => (
              <button
                key={index}
                onClick={() => selectCategory(item.category)}
                className="w-[180px] shrink-0 sm:w-[210px]"
              >
                <img
                  src={item.image}
                  alt="Promotional offer"
                  className="h-auto w-full rounded-xl object-contain"
                />
              </button>
            ))}

          </section>
        )}

        {/* SUGGESTED FOR YOU */}
        {!search && category === "All" && (
          <section className="overflow-hidden rounded-xl bg-white px-3 py-4 sm:px-4">

            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-gray-800">
                Suggested For You
              </h2>

              <button
                onClick={() =>
                  document.getElementById("suggested-products")?.scrollBy({
                    left: 700,
                    behavior: "smooth",
                  })
                }
                className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-xl text-white hover:bg-blue-700"
              >
                →
              </button>
            </div>

            <div
              id="suggested-products"
              className="flex gap-3 overflow-x-auto scroll-smooth pb-2 sm:gap-4"
              style={{ scrollbarWidth: "none" }}
            >
              {suggestedPerfumes.map((product) => (
                <button
                  key={product.id}
                  onClick={() => onOpen(product)}
                  className="w-[165px] shrink-0 text-left sm:w-[180px] lg:w-[calc(16.6667%-13.333px)]"
                >
                  <div className="relative h-[190px] overflow-hidden rounded-lg bg-gray-50 sm:h-[230px]">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain p-2 transition duration-300 hover:scale-105"
                    />

                    <span className="absolute bottom-2 left-2 rounded bg-white px-1.5 py-1 text-xs font-bold text-gray-800 shadow-sm">
                      {product.rating}{" "}
                      <span className="text-green-600">★</span>
                    </span>

                  </div>

                  <h3 className="mt-2 line-clamp-2 min-h-[40px] text-sm text-gray-800">
                    {product.name}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-extrabold text-gray-900">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <span className="text-xs text-gray-400 line-through">
                      ₹{product.oldPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-semibold text-green-700">
                    Hot Deal
                  </p>

                </button>
              ))}
            </div>

          </section>
        )}

        {/* TOP VALUE DEALS */}
        {!search && category === "All" && <TopValueDeals />}

        {/* ================================== */}
        {/* DEALS OF THE DAY / PRODUCTS */}
        {/* ================================== */}

        <section
          id="products"
          className="scroll-mt-40 overflow-hidden rounded-xl bg-white shadow-sm"
        >
          <div className="flex items-center justify-between border-b p-4 sm:p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#2874f0]">
                Discover your favourites
              </p>

              <h2 className="mt-1 text-xl font-extrabold text-gray-900 sm:text-2xl">
                {search
                  ? "Search Results"
                  : category === "All"
                    ? "Deals of the Day"
                    : category}
              </h2>
            </div>

            <span className="text-xs text-gray-500 sm:text-sm">
              {filtered.length} Products
            </span>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {filtered.map(renderProduct)}
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="text-5xl">🔍</div>

              <h3 className="mt-4 text-lg font-bold text-gray-800">
                No products found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try searching for something else.
              </p>

              <button
                onClick={() => setCategory("All")}
                className="mt-5 rounded-md bg-[#2874f0] px-6 py-2 text-sm font-bold text-white"
              >
                View All Products
              </button>
            </div>
          )}
        </section>

        {/* ================================== */}
        {/* BOTTOM PROMOTION */}
        {/* ================================== */}

        {!search && (
          <section className="rounded-xl bg-gradient-to-r from-blue-950 to-blue-600 px-5 py-9 text-center text-white">
            <h2 className="text-xl font-extrabold sm:text-3xl">
              Your next favourite product is waiting!
            </h2>

            <p className="mt-2 text-sm text-blue-100">
              Explore amazing deals and discover something new.
            </p>

            <button
              onClick={() => {
                setCategory("All");

                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="mt-5 rounded-md bg-yellow-400 px-7 py-3 text-sm font-bold text-gray-900 hover:bg-yellow-300"
            >
              Explore Products →
            </button>
          </section>
        )}

      </div>
    </main>
  );
}