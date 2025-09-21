import React, { useState } from "react";
import {
  FaSearch,
  FaShoppingCart,
  FaMapMarkerAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../redux/userSlice"; // Adjust path

const PreHeader = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);
  const currentUser = useSelector((state) => state.user.currentUser);

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const [showLangMenu, setShowLangMenu] = useState(false);
  const [selectedLang, setSelectedLang] = useState({
    code: "EN",
    flag: "https://flagcdn.com/w20/in.png",
    name: "English",
  });

  const languages = [
    { code: "EN", name: "English", flag: "https://flagcdn.com/w20/in.png" },
    { code: "HI", name: "हिंदी", flag: "https://flagcdn.com/w20/in.png" },
    { code: "FR", name: "Français", flag: "https://flagcdn.com/w20/fr.png" },
    { code: "DE", name: "Deutsch", flag: "https://flagcdn.com/w20/de.png" },
  ];

  const handleLangSelect = (lang) => {
    setSelectedLang(lang);
    setShowLangMenu(false);
  };

  const [showCatMenu, setShowCatMenu] = useState(false);
  const [selectedCat, setSelectedCat] = useState("All Categories");
  const Categories = [
    "All Categories",
    "Alexa Skills",
    "Amazon Devices",
    "Amazon Fashion",
    "Amazon Fresh",
    "Amazon Fresh Meat",
    "Amazon Pharmacy",
    "Appliances",
    "Apps & Games",
    "Audible Audiobooks",
    "Baby",
    "Beauty",
    "Books",
    "Car & Motorbike",
    "Clothing & Accessories",
    "Collectibles",
  ];
  const handleCatSelect = (cat) => {
    setSelectedCat(cat);
    setShowCatMenu(false);
  };

  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMobileAccountMenu, setShowMobileAccountMenu] = useState(false);

  const handleMobileNav = (path) => {
    navigate(path);
    setMobileMenuOpen(false); // close mobile menu
    setShowMobileAccountMenu(false); // close account dropdown
  };

  return (
    <div className="w-full shadow-md fixed top-0 z-50 bg-[#131921] text-white">
      <div className="flex items-center justify-between px-4 py-2 text-sm xl:justify-evenly">
        {/* Logo */}
        <div
          className="flex items-center cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img
            src="/amazon_PNG25.png"
            alt="Amazon"
            className="h-8 object-contain"
          />
          <span className="hidden md:inline">.in</span>
        </div>

        {/* Hamburger for mobile */}
        <div className="xl:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden xl:flex flex-grow items-center justify-evenly space-x-6">
          {/* Location */}
          <div
            className="flex items-center ml-5 space-x-4 cursor-pointer"
            onClick={() => navigate("/profile")}
          >
            <FaMapMarkerAlt />
            <span>
              <p className="text-xs">Delivering to</p>
              {currentUser &&
              currentUser.addresses &&
              currentUser.addresses.length > 0 ? (
                <p className="font-medium text-xs">
                  {currentUser.addresses[0].street},{" "}
                  {currentUser.addresses[0].city}
                </p>
              ) : (
                <p className="font-medium text-xs">Add Address</p>
              )}
            </span>
          </div>

          {/* Search */}
          <div className="flex-grow flex max-w-2xl bg-white rounded relative border border-transparent focus-within:border-[#febd69] focus-within:ring-2 focus-within:ring-[#febd69]">
            {/* Category Selector */}
            <div className="relative text-xs bg-gray-200 text-black">
              <button
                className="border px-3 py-3 w-32 text-left"
                onClick={() => setShowCatMenu(!showCatMenu)}
              >
                {selectedCat}
              </button>
              {showCatMenu && (
                <div className="absolute left-0 shadow-md rounded mt-1 max-h-60 overflow-y-auto z-50 w-48 bg-white">
                  {Categories.map((cat, index) => (
                    <div
                      key={index}
                      onClick={() => handleCatSelect(cat)}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-black"
                    >
                      {cat}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <input
              type="text"
              placeholder={`Search in ${selectedCat}`}
              className="flex-grow px-3 py-2 bg-white text-black outline-none"
            />
            <button className="bg-[#febd69] px-4 flex items-center">
              <FaSearch className="text-black" />
            </button>
          </div>

          {/* Language */}
          <div
            className="relative flex items-center space-x-1 cursor-pointer"
            onClick={() => setShowLangMenu(!showLangMenu)}
          >
            <img src={selectedLang.flag} alt="Flag" className="w-5 h-4" />
            <span>{selectedLang.code} ▾</span>
            {showLangMenu && (
              <div className="absolute top-10 right-0 bg-white text-black shadow-md rounded-md w-40 z-50">
                {languages.map((lang) => (
                  <div
                    key={lang.code}
                    onClick={() => handleLangSelect(lang)}
                    className="flex items-center px-3 py-2 hover:bg-gray-200 cursor-pointer"
                  >
                    <img
                      src={lang.flag}
                      alt={lang.name}
                      className="w-5 h-4 mr-2"
                    />
                    <span>{lang.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Account */}
          <div
            className="relative cursor-pointer"
            onMouseEnter={() => setShowAccountMenu(true)}
            onMouseLeave={() => setShowAccountMenu(false)}
          >
            <p className="text-xs">
              Hello, {currentUser ? currentUser.name : "Sign In"}
            </p>
            <p className="font-bold text-sm">Account & Lists ▾</p>

            {showAccountMenu && (
              <div className="absolute right-0 top-full mt-0 bg-white text-black w-48 shadow-md rounded z-50">
                {!currentUser ? (
                  <>
                    <div
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => navigate("/login")}
                    >
                      Sign In
                    </div>
                    <div
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => navigate("/signup")}
                    >
                      Sign Up
                    </div>
                  </>
                ) : (
                  <>
                    <div
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => navigate("/profile")}
                    >
                      Your Profile
                    </div>
                    <div
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        dispatch(logout());
                        navigate("/login");
                      }}
                    >
                      Sign Out
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Orders */}
          <div className="cursor-pointer" onClick={() => navigate("/orders")}>
            <p className="text-xs">Returns</p>
            <p className="font-bold text-sm">& Orders</p>
          </div>

          {/* Cart */}
          <div
            className="cursor-pointer flex items-center relative"
            onClick={() => navigate("/cart")}
          >
            <FaShoppingCart size={20} />
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {totalQuantity}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#131921] text-white p-4 space-y-4">
          {/* Account - Mobile */}
          <div className="relative">
            <div
              className="flex items-center justify-between cursor-pointer hover:text-yellow-400 px-2 py-1"
              onClick={() => setShowMobileAccountMenu(!showMobileAccountMenu)}
            >
              {currentUser ? (
                <span className="font-bold">Hello, {currentUser.name}</span>
              ) : (
                <span className="font-bold">Sign In</span>
              )}
              <span className="ml-2">{showMobileAccountMenu ? "▲" : "▼"}</span>
            </div>

            {showMobileAccountMenu && (
              <div className="flex flex-col space-y-1 mt-1 bg-[#222] text-white rounded-md p-2">
                {currentUser ? (
                  <>
                    <div
                      className="cursor-pointer hover:text-yellow-400"
                      onClick={() => handleMobileNav("/profile")}
                    >
                      Your Profile
                    </div>
                    <div
                      className="cursor-pointer hover:text-yellow-400"
                      onClick={() => {
                        dispatch(logout());
                        handleMobileNav("/login");
                      }}
                    >
                      Sign Out
                    </div>
                  </>
                ) : (
                  <>
                    <div
                      className="cursor-pointer hover:text-yellow-400"
                      onClick={() => handleMobileNav("/login")}
                    >
                      Sign In
                    </div>
                    <div
                      className="cursor-pointer hover:text-yellow-400"
                      onClick={() => handleMobileNav("/signup")}
                    >
                      Sign Up
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Location - Mobile */}
          <div
            className="flex items-center space-x-2 cursor-pointer hover:text-yellow-400"
            onClick={() => handleMobileNav("/profile")}
          >
            <FaMapMarkerAlt size={18} />
            <div className="flex flex-col text-xs">
              <span>Delivering to</span>
              {currentUser &&
              currentUser.addresses &&
              currentUser.addresses.length > 0 ? (
                <span className="font-medium">
                  {currentUser.addresses[0].street},{" "}
                  {currentUser.addresses[0].city}
                </span>
              ) : (
                <span className="font-medium">Add Address</span>
              )}
            </div>
          </div>

          {/* Search
          <div className="flex rounded overflow-hidden">
            <input
              type="text"
              placeholder={`Search in ${selectedCat}`}
              className="px-3 py-2 text-black outline-none"
            />
            <button className="bg-[#febd69] px-4 flex items-center">
              <FaSearch className="text-black" />
            </button>
          </div> */}

          {/* Orders - Mobile */}
          <div
            className="cursor-pointer hover:text-yellow-400"
            onClick={() => handleMobileNav("/orders")}
          >
            <p className="text-xs">Returns</p>
            <p className="font-bold text-sm">& Orders</p>
          </div>

          {/* Cart */}
          <div
            className="cursor-pointer flex items-center relative mt-2"
            onClick={() => handleMobileNav("/cart")}
          >
            <FaShoppingCart size={20} />
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalQuantity}
              </span>
            )}
            <span className="ml-2 font-bold text-sm">Cart</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default PreHeader;
