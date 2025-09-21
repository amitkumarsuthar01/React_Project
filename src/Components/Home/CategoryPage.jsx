import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import SidebarFilters from "./SidebarFilters";
import { toast } from "react-toastify";

const CategoryPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);

  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [inStock, setInStock] = useState(false);
  const [freeShipping, setFreeShipping] = useState(false);
  const [rating, setRating] = useState(0);
  const [brands, setBrands] = useState([]);
  const [sort, setSort] = useState("default");

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/category/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const applyFilters = useCallback(() => {
    let temp = [...products];

    // Price filter
    temp = temp.filter((p) => p.price <= priceRange[1]);

    // Stock & Free Shipping
    if (inStock) temp = temp.filter((p) => p.stock > 0);
    if (freeShipping) temp = temp.filter((p) => p.discountPercentage > 10);

    // Rating
    if (rating > 0) temp = temp.filter((p) => p.rating >= rating);

    // Brand
    if (brands.length > 0) {
      temp = temp.filter((p) =>
        brands.some((b) => p.title.toLowerCase().includes(b.toLowerCase()))
      );
    }

    // Sorting
    if (sort === "price-low") temp.sort((a, b) => a.price - b.price);
    if (sort === "price-high") temp.sort((a, b) => b.price - a.price);
    if (sort === "rating") temp.sort((a, b) => b.rating - a.rating);

    setFiltered(temp);
  }, [products, priceRange, inStock, freeShipping, rating, brands, sort]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const handleAddToCart = (p) => {
    if (!currentUser) {
      toast.error("Please login to add items to cart");
      navigate("/login");
      return;
    }

    dispatch(
      addToCart({
        id: p.id,
        title: p.title,
        price: Math.round(p.price * 83), // INR conversion
        thumbnail: p.thumbnail,
      })
    );

    toast.success("Item added to cart!");
  };

  if (loading) return <p className="text-center py-10">Loading products...</p>;

  return (
    <div className="flex w-full">
      {/* Sidebar */}
      <SidebarFilters
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        inStock={inStock}
        setInStock={setInStock}
        freeShipping={freeShipping}
        setFreeShipping={setFreeShipping}
        rating={rating}
        setRating={setRating}
        brands={brands}
        setBrands={setBrands}
      />

      {/* Main Products */}
      <main className="flex-1 p-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold capitalize">{id} Products</h1>
          <select
            className="border p-2 rounded"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort by</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="border rounded-lg p-3 shadow hover:shadow-lg transition"
            >
              <img
                src={p.thumbnail}
                alt={p.title}
                className="w-full h-40 object-contain mb-2"
              />
              <h3 className="text-sm font-semibold">{p.title}</h3>
              <p className="text-gray-500 text-xs truncate">{p.description}</p>
              <div className="flex items-center text-yellow-500 text-sm mt-1">
                {Array(Math.round(p.rating))
                  .fill()
                  .map((_, i) => (
                    <FaStar key={i} />
                  ))}
              </div>
              <p className="font-bold text-lg mt-2">₹{Math.round(p.price * 83)}</p>
              <p className="text-xs text-green-600">
                {p.stock > 0 ? "In Stock" : "Out of Stock"}
              </p>
              <button
                className="mt-3 w-full bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-1 rounded"
                onClick={() => handleAddToCart(p)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default CategoryPage;