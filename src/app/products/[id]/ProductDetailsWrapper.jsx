"use client";

import { useState, useContext, useEffect } from "react";
import ProductDetails from "@/components/ProductDetails";
import RecentlyViewed from "@/components/RecentlyViewed";
import { CartContext } from "@/context/CartContext";

export default function ProductDetailsWrapper({ product }) {
  const { addToCart } = useContext(CartContext);

  // BUG 1: No default color selected ✅
  const [selectedColor, setSelectedColor] = useState(
    product.variants[0]?.color || []
  );
  const [selectedSize, setSelectedSize] = useState("");

  // BUG 2: Always shows first variant's sizes regardless of selected color ✅
  const availableSizesForColor = product.variants[0]?.sizes || [];

  // BUG 6: Empty dependency array - won't reset when color changes ✅
  useEffect(() => {
    setSelectedSize("");
  }, [selectedColor]);

  // BUG 5: Only checks size, not color ✅
  const handleAddToCart = (product, selectedColor, selectedSize) => {
    if (!selectedSize) {
      alert("Please select a size.");
      return;
    }
    if (!selectedColor) {
      alert("Please select a color.");
      return;
    }

    addToCart(product, selectedColor, selectedSize);
  };
  //here we set viewed product to localstorage
  useEffect(() => {
    let recent = JSON.parse(localStorage.getItem("recent")) || [];
    const index = recent.findIndex((p) => p.id === product.id);

    if (index > -1) {
      // Update existing product
      recent[index] = product;
    } else {
      //if more than 3 remove the last viewed product
      if (recent.length >= 3) {
        recent.shift();
      }
      recent.push(product);
    }
    localStorage.setItem("recent", JSON.stringify(recent));
  }, [product]);

  return (
    <>
      <ProductDetails
        product={product}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        onColorSelect={setSelectedColor}
        onSizeSelect={setSelectedSize}
        onAddToCart={handleAddToCart}
        availableSizesForColor={availableSizesForColor}
      />
      <RecentlyViewed />
    </>
  );
}
