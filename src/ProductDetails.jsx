import React from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "./Products";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === parseInt(id));

  if (!product) {
    return (
      <div className="text-center p-10">
        <h2 className="text-2xl font-bold text-red-600">المنتج غير موجود ❌</h2>
        <Link to="/" className="text-blue-600 underline mt-4 block">
          العودة إلى الصفحة الرئيسية
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow-md mt-10">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-80 object-contain rounded-xl mb-4"
      />
      <h1 className="text-3xl font-bold mb-2 text-gray-800">{product.name}</h1>
      <p className="text-lg text-gray-600 mb-3">التصنيف: {product.category}</p>
      <p className="text-2xl font-semibold text-green-600 mb-4">
        السعر: {product.price}
      </p>
      <p className="text-gray-700 leading-relaxed mb-6">
        هذا المنتج من أفضل الاختيارات لدينا، يتميز بجودة عالية وتصميم عصري.
      </p>
      <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-lg font-medium transition">
        🛒 أضف إلى السلة
      </button>
    </div>
  );
}
