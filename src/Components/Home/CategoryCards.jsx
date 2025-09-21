import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CategoryCards = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=150");
        const data = await res.json();

        // Group by category
        const grouped = data.products.reduce((acc, product) => {
          if (!acc[product.category]) acc[product.category] = [];
          acc[product.category].push(product);
          return acc;
        }, {});

        const formatted = Object.keys(grouped).map((cat) => ({
          id: cat,
          title: cat.charAt(0).toUpperCase() + cat.slice(1).replace("-", " "),
          items: grouped[cat].slice(0, 4), // show only 4 items in the card
        }));

        setCategories(formatted);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {categories.map((category) => (
        <div
          key={category.id}
          className="bg-white shadow-md rounded-md p-4 border cursor-pointer hover:shadow-xl transition"
          onClick={() => navigate(`/category/${category.id}`)}
        >
          <h2 className="text-lg font-semibold mb-3">{category.title}</h2>
          <div className="grid grid-cols-2 gap-4">
            {category.items.map((item) => (
              <div key={item.id} className="text-center">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-20 object-contain rounded"
                />
                <p className="text-xs mt-1 truncate">{item.title}</p>
              </div>
            ))}
          </div>
          <p className="text-blue-600 text-sm mt-3 cursor-pointer">See more</p>
        </div>
      ))}
    </div>
  );
};

export default CategoryCards;
