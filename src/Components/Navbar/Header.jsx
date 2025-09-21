import React from "react";
import { FaBars } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div className="w-full shadow-md relative pt-14">
      <div className="bg-[#232f3e] text-white flex items-center px-4 py-2 text-xs">
        {/* Left - All menu */}
        <NavLink className="flex items-center cursor-pointer space-x-2 border border-transparent hover:border-white px-2 py-1 flex-shrink-0">
          <FaBars />
          <span className="font-bold">All</span>
        </NavLink>

        {/* Scrollable Nav (hidden scrollbar) */}
        <div className="flex items-center space-x-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Fresh</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">MX Player</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Sell</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Bestsellers</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Today's Deals</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Mobiles</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Prime</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">New Releases</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Customer service</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Electronics</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Fashion</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Home & Kitchen</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Amazon Pay</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Computers</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Books</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Home Improvement</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Beauty & Personal Care</NavLink>
          <NavLink className="border border-transparent hover:border-white px-2 py-1 flex-shrink-0">Car & Motorbike</NavLink>
        </div>
      </div>
    </div>
  );
};

export default Header;
