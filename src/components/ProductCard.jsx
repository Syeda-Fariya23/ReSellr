import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const ProductCard = ({ productData }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [message, setMessage] = useState("");

  // Check whether this product is already saved
  useEffect(() => {
    const savedProducts = JSON.parse(
      localStorage.getItem("savedProducts") || "[]"
    );

    setIsSaved(
      savedProducts.some(
        (product) => product.id === productData.id
      )
    );
  }, [productData.id]);

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const savedProducts = JSON.parse(
      localStorage.getItem("savedProducts") || "[]"
    );

    let updatedProducts;

    if (isSaved) {
      // Remove product
      updatedProducts = savedProducts.filter(
        (product) => product.id !== productData.id
      );

      setIsSaved(false);
      setMessage("Product removed from saved items");
    } else {
      // Add product
      updatedProducts = [...savedProducts, productData];

      setIsSaved(true);
      setMessage("Product added to saved items ");
    }

    localStorage.setItem(
      "savedProducts",
      JSON.stringify(updatedProducts)
    );

    window.dispatchEvent(new Event("savedProductsUpdated"));

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  return (
    <div className="relative bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group border border-[#DCE3D6]">

      {/* Product Image and Details */}
      <Link to={`/product/${productData.id}`}>

        <div className="h-36 xs:h-44 sm:h-48 md:h-52 bg-[#DCE3D6] overflow-hidden relative">

          <img
            src={productData.image}
            alt={productData.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />

          {/* Condition Badge */}
          <span
            className={`absolute top-2 left-2 sm:top-3 sm:left-3 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold ${productData.condition === "new"
                ? "bg-[#829B78] text-white"
                : "bg-[#303B32] text-white"
              }`}
          >
            {productData.condition === "new" ? "New" : "Used"}
          </span>

        </div>

        {/* Product Details */}
        <div className="p-3 sm:p-4 md:p-5">

          <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#829B78] font-semibold mb-1.5 sm:mb-2">
            {productData.category}
          </p>

          <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#303B32] capitalize mb-2 line-clamp-1">
            {productData.name}
          </h3>

          <p className="text-lg sm:text-xl md:text-2xl font-bold text-[#303B32] mb-2 sm:mb-3">
            ₹{productData.price.toLocaleString("en-IN")}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE3D6] pt-2 sm:pt-3">

            <p className="text-xs sm:text-sm text-gray-500 truncate">
              {productData.location}
            </p>

            <span className="text-[10px] sm:text-xs text-[#829B78] font-medium">
              ReSellr
            </span>

          </div>

        </div>
      </Link>

      {/* Save Heart Button */}
      <button
        type="button"
        onClick={handleSave}
        aria-label={isSaved ? "Remove from saved items" : "Save product"}
        className={`absolute top-3 right-3 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md transition-all duration-200 hover:scale-110 active:scale-90 ${isSaved ? "text-red-500" : "text-gray-500"
          }`}
      >
        <Heart
          size={22}
          fill={isSaved ? "currentColor" : "none"}
          className={isSaved ? "animate-heart-pop" : ""}
        />
      </button>

      {/* Popup Message */}
      {message && (
        <div className="absolute top-14 right-3 z-20 bg-[#303B32] text-white text-xs sm:text-sm px-3 py-2 rounded-lg shadow-lg animate-fade-in">
          {message}
        </div>
      )}
    </div>
  );
};

export default ProductCard;
