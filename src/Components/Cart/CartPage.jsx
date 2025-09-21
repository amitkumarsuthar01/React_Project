import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../../redux/cartSlice";
import { addOrder as addUserOrder } from "../../redux/userSlice";
import { toast } from "react-toastify";
import { NavLink, useNavigate } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi"; // <-- import icon

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart.items);
  const currentUser = useSelector((state) => state.user.currentUser);

  const total = items
    .reduce((sum, i) => sum + i.price * i.quantity, 0)
    .toFixed(2);

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [selectedAddressIndex, setSelectedAddressIndex] = useState(0);

  if (!currentUser) {
    toast.error("Please login to place an order.");
    navigate("/login");
    return null;
  }

  if (!currentUser.addresses || currentUser.addresses.length === 0) {
    return (
      <div className="p-6 flex flex-col items-center justify-center h-64">
        <p>No saved address found. Please add an address in your profile.</p>
        <NavLink to="/profile" className="text-blue-500 underline">
          Go to Profile
        </NavLink>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="p-6 flex flex-col items-center justify-center h-64">
        <FiShoppingCart className="text-gray-400 w-20 h-20 mb-4" />{" "}
        {/* Icon for empty cart */}
        <p className="text-lg font-medium mb-2">Your cart is empty.</p>
        <NavLink
          to="/"
          className="inline-block px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition-colors"
        >
          Continue Shopping
        </NavLink>
      </div>
    );
  }

  const handleCheckout = () => {
    const order = {
      items: [...items],
      total: Number(total),
      shippingAddress: currentUser.addresses[selectedAddressIndex],
      paymentMethod,
      status: "Placed",
      date: new Date().toISOString(),
    };

    dispatch(addUserOrder(order));
    dispatch(clearCart());
    toast.success("Order placed successfully!");
    navigate("/orders");
  };

  return (
    <div className="p-6 flex flex-col md:flex-row gap-6">
      <div className="flex-1 flex flex-col gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 border rounded-lg p-4 shadow hover:shadow-lg transition-shadow bg-white"
          >
            {/* Product Image */}
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-20 h-20 object-cover rounded"
            />

            {/* Product Details */}
            <div className="flex-1 flex flex-col">
              <span className="font-semibold text-lg">{item.title}</span>
              <span className="text-gray-600">Quantity: {item.quantity}</span>
            </div>

            {/* Price */}
            <div className="font-bold text-lg">
              ₹{(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="md:w-80 border rounded-lg p-6 bg-white shadow">
        <h3 className="text-xl font-bold mb-4">Checkout</h3>

        {/* Select Shipping Address */}
        <div className="mb-4">
          <label className="block font-semibold mb-1">Shipping Address:</label>
          <select
            value={selectedAddressIndex}
            onChange={(e) => setSelectedAddressIndex(Number(e.target.value))}
            className="w-full border rounded px-2 py-1"
          >
            {currentUser.addresses.map((addr, idx) => (
              <option key={idx} value={idx}>
                {addr.name}, {addr.street}, {addr.city}, {addr.state} -{" "}
                {addr.pincode}, Ph: {addr.phone}
              </option>
            ))}
          </select>
          <NavLink to="/profile" className="text-blue-500 underline mt-2 block">
            Update/Add Address
          </NavLink>
        </div>

        {/* Payment Method */}
        <div className="mb-4">
          <label className="block font-semibold mb-1">Payment Method:</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full border rounded px-2 py-1"
          >
            <option value="Cash on Delivery">Cash on Delivery</option>
            <option value="Card">Card</option>
            <option value="UPI">UPI</option>
          </select>
        </div>

        {/* Total & Place Order */}
        <div className="flex justify-between mb-4">
          <span className="font-semibold">Total:</span>
          <span className="font-bold">₹{total}</span>
        </div>

        <button
          onClick={handleCheckout}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default CartPage;
