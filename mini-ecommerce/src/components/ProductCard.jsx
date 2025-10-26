import React, { memo } from 'react'; //TODO 6: import memo

//TODO 5: ใช้ React.memo เพื่อป้องกัน re-render ที่ไม่จำเป็น
function ProductCard({ product, onAddToCart }) {
  return (
    <div className="card flex flex-col justify-between p-4 bg-gray-800 text-white rounded-lg shadow hover:shadow-lg transition-all">
      <img src={product.image} alt={product.title} className="h-48 object-contain mb-4" />
      <div className="flex-1">
        <h3 className="font-semibold text-lg mb-1">{product.title}</h3>
        <p className="text-green-400 font-bold mb-2">${product.price}</p>
        <p className="text-sm text-gray-300 line-clamp-2">{product.description}</p>
      </div>
      <button
        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition-colors"
        onClick={onAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;