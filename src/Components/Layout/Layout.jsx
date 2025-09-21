// Layout.jsx
import React from "react";
import PreHeader from "../Navbar/PreHeader";
import Header from "../Navbar/Header";
import Footer from "../Footer/Footer";

const Layout = ({ children }) => {
  return (
    <>
      <PreHeader />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
