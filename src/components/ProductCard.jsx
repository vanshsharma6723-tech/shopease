export default function ProductCard({
  product,
  onAdd,
  onOpen,
  wished,
  onWish,
}) {
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return (
    <article className="group relative flex h-full flex-col border-b border-r border-gray-100 bg-white p-3 transition duration-300 hover:shadow-lg sm:p-5">

      {/* Wishlist */}
      <button
        onClick={onWish}
        aria-label="Toggle wishlist"
        className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl shadow-sm transition hover:scale-110 ${
          wished ? "text-red-500" : "text-gray-400 hover:text-red-500"
        }`}
      >
        {wished ? "♥" : "♡"}
      </button>

      {/* Product Image */}
      <button
        onClick={onOpen}
        className="flex h-40 w-full shrink-0 items-center justify-center overflow-hidden bg-white sm:h-48"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700";
          }}
          className="h-full w-full object-contain p-2 transition duration-300 group-hover:scale-105"
        />
      </button>

      {/* Product Information */}
      <div className="mt-3 flex flex-1 flex-col">

        {/* Product Name */}
        <button onClick={onOpen} className="text-left">
          <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-gray-800 transition hover:text-[#2874f0]">
            {product.name}
          </h3>
        </button>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-2">
          <span className="rounded-sm bg-green-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
            {product.rating} ★
          </span>

          <span className="text-[10px] text-gray-400">
            {product.category}
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-base font-bold text-gray-900">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <del className="text-xs text-gray-400">
            ₹{product.oldPrice.toLocaleString("en-IN")}
          </del>
        </div>

        {/* Discount */}
        <p className="mt-1 text-xs font-semibold text-green-600">
          {discount}% off
        </p>

        {/* Badge */}
        <div className="mt-2">
          <span className="inline-block rounded-sm bg-yellow-50 px-2 py-1 text-[10px] font-semibold text-orange-700">
            {product.badge}
          </span>
        </div>

        {/* Add To Cart */}
        <button
          onClick={onAdd}
          className="mt-auto w-full bg-[#2874f0] py-2.5 text-xs font-bold text-white transition hover:bg-blue-700"
        >
          ADD TO CART
        </button>

      </div>
    </article>
  );
}