import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../features/cart/cartSlice';

function CartPage() {
  const items = useSelector((state) => state.cart.items); //ดึง items จาก store
  const dispatch = useDispatch();

  if (!items || items.length === 0) return <p className="text-center mt-10">Your cart is empty.</p>;

  return (
    <div className="p-4 space-y-4">
      {items.map((item) => (
        <div key={item.id} className="flex items-center gap-4 border p-4 rounded">
          <img src={item.image} alt={item.title} className="w-16 h-16 object-cover" />
          <div className="flex-1">
            <h2 className="font-semibold">{item.title}</h2>
            <p>${item.price}</p>
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() =>
                  dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                }
                className="px-2 py-1 bg-gray-200 rounded"
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() =>
                  dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                }
                className="px-2 py-1 bg-gray-200 rounded"
              >
                +
              </button>
            </div>
          </div>
          <button
            onClick={() => dispatch(removeItem(item.id))}
            className="px-3 py-1 bg-red-500 text-white rounded"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default CartPage;