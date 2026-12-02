import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

const SavedProducts = () => {
  const [savedProducts, setSavedProducts] = useState([])
  useEffect(()=>{
    const getSavedProducts=()=>{
      const products=JSON.parse(
        localStorage.getItem("savedProducts")||"[]"
      )
      setSavedProducts(products)
    }
    getSavedProducts();

    window.addEventListener("savedProductsUpdated", getSavedProducts);

    return () => {
      window.removeEventListener(
        "savedProductsUpdated",
        getSavedProducts
      );
    };
  }, []);
  return (
    <div className="min-h-screen bg-[#F4F0E6] px-4 py-8 sm:px-8">

      <h1 className="text-2xl sm:text-3xl font-bold text-[#303B32] mb-6">
        Saved Products
      </h1>

      {savedProducts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-lg text-gray-500">
            You haven't saved any products yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {savedProducts.map((product) => (
            <ProductCard
              key={product.id}
              productData={product}
            />
          ))}
        </div>
      )}

    </div>
  );
};

export default SavedProducts;