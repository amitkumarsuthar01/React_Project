import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { returnOrder } from "../../redux/userSlice";
import { toast } from "react-toastify";
import { FiPackage } from "react-icons/fi"; // Icon for empty orders

const OrdersPage = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const orders = currentUser?.orders || [];

  if (!currentUser) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <p className="text-lg mb-4">Please login to view your orders.</p>
        <a href="/login" className="inline-block px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition-colors">
          Go to Login
        </a>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <FiPackage className="w-20 h-20 text-gray-400 mb-4 animate-bounce" />
        <p className="text-lg font-medium mb-2">No orders placed yet.</p>
        <a href="/" className="text-blue-500 underline">
          Shop Now
        </a>
      </div>
    );
  }

  const handleReturn = (index) => {
    dispatch(returnOrder({ orderIndex: index }));
    toast.success("Order marked as returned");
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-8 text-center md:text-left">
        Your Orders
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow flex flex-col"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-lg">Order #{idx + 1}</h2>
              <span
                className={`px-2 py-1 text-sm font-medium rounded ${
                  order.status === "Returned"
                    ? "bg-red-100 text-red-600"
                    : "bg-green-100 text-green-600"
                }`}
              >
                {order.status}
              </span>
            </div>

            <p className="text-sm mb-1">
              <strong>Date:</strong> {new Date(order.date).toLocaleString()}
            </p>
            <p className="text-sm mb-1">
              <strong>Payment:</strong> {order.paymentMethod}
            </p>
            <p className="text-sm mb-2">
              <strong>Total:</strong> ₹{order.total.toFixed(2)}
            </p>

            <div className="mb-3">
              <strong>Shipping Address:</strong>
              <p className="text-sm">
                {order.shippingAddress.name}, {order.shippingAddress.street},{" "}
                {order.shippingAddress.city}, {order.shippingAddress.state} -{" "}
                {order.shippingAddress.pincode}, Ph:{" "}
                {order.shippingAddress.phone}
              </p>
            </div>

            <div className="mb-3">
              <strong>Items:</strong>
              <ul className="list-none text-sm mt-2">
                {order.items.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 mb-2 border-b pb-2"
                  >
                    {item.thumbnail && (
                      <img
                        src={item.thumbnail} // use thumbnail
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded"
                      />
                    )}
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p>Quantity: {item.quantity}</p>
                      <p>₹{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2 mt-auto">
              {order.status !== "Returned" && (
                <button
                  onClick={() => handleReturn(idx)}
                  className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                >
                  Return Order
                </button>
              )}
              {order.status !== "Returned" && (
                <button
                  onClick={() => toast.info("Tracking feature coming soon!")}
                  className="w-full px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition-colors"
                >
                  Track Order
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
