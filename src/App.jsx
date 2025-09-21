import React from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./Components/Layout/Layout";
import TopCarousel from "./Components/Home/TopCarousel";
import CategoryCards from "./Components/Home/CategoryCards";
import SignIn from "./Components/SignUp/SignIn";
import SignUp from "./Components/SignUp/SignUp";
import CategoryPage from "./Components/Home/CategoryPage";
import CartPage from "./Components/Cart/CartPage";
import ProfilePage from "./Components/SignUp/ProfilePage";
import OrdersPage from "./Components/Cart/OrderPage";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";

const App = () => {
  return (
    <Routes>
      {/* Auth Pages without header/footer */}
      <Route path="/login" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />

      {/* Pages with header/footer */}
      <Route
        path="/"
        element={
          <Layout>
            <TopCarousel />
            <CategoryCards />
          </Layout>
        }
      />

      <Route
        path="/profile"
        element={
          <Layout>
            <ProfilePage />
          </Layout>
        }
      />

      <Route
        path="/orders"
        element={
          <Layout>
            <OrdersPage />
          </Layout>
        }
      />

      <Route
        path="/category/:id"
        element={
          <Layout>
            <CategoryPage />
          </Layout>
        }
      />

      <Route
        path="/cart"
        element={
          <Layout>
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          </Layout>
        }
      />
    </Routes>
  );
};

export default App;
