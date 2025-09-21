import React from "react";

const SidebarFilters = ({
  priceRange,
  setPriceRange,
  inStock,
  setInStock,
  freeShipping,
  setFreeShipping,
  rating,
  setRating,
}) => {
  return (
    <aside className="w-64 p-4 border-r hidden lg:block">
      {/* Price Range */}
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Price Range (₹)</h2>
        <input
          type="range"
          min="0"
          max="2000"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([0, Number(e.target.value)])}
          className="w-full"
        />
        <p className="text-sm mt-1">Up to ₹{priceRange[1]}</p>
      </div>

      {/* In Stock */}
      <div className="mb-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
          />
          <span>In Stock Only</span>
        </label>
      </div>

      {/* Free Shipping */}
      <div className="mb-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={freeShipping}
            onChange={(e) => setFreeShipping(e.target.checked)}
          />
          <span>Free Shipping</span>
        </label>
      </div>

      {/* Rating */}
      <div className="mb-4">
        <h2 className="font-semibold mb-2">Minimum Rating</h2>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="border p-1 w-full"
        >
          <option value={0}>Any</option>
          <option value={1}>1 & up</option>
          <option value={2}>2 & up</option>
          <option value={3}>3 & up</option>
          <option value={4}>4 & up</option>
          <option value={5}>5</option>
        </select>
      </div>
    </aside>
  );
};

export default SidebarFilters;
