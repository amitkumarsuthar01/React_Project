import React, { useState, useEffect } from "react";

const Footer = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [openSection, setOpenSection] = useState(null);
  const year = new Date().getFullYear();

  // Scroll handler
  const handleScroll = () => {
    setShowBackToTop(window.scrollY > 300);
  };

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Attach scroll listener
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Toggle collapsible (mobile)
  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const sections = [
    {
      title: "Get to Know Us",
      links: ["About Amazon", "Careers", "Press Releases", "Amazon Science"],
    },
    {
      title: "Connect with Us",
      links: ["Facebook", "Twitter", "Instagram"],
    },
    {
      title: "Make Money with Us",
      links: ["Sell on Amazon", "Become an Affiliate", "Advertise Your Products"],
    },
  ];

  return (
    <footer className="bg-gray-800 text-white mt-10">
      {/* Back to Top Bar */}
      {showBackToTop && (
        <div
          className="bg-gray-700 hover:bg-gray-600 cursor-pointer py-4 text-center text-sm font-medium"
          onClick={scrollToTop}
        >
          Back to top
        </div>
      )}

      <div className="container mx-auto px-6 lg:px-8 py-8">
        {/* Desktop sections */}
        <div className="hidden md:grid grid-cols-3 gap-8">
          {sections.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
              <ul>
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="hover:underline">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile collapsibles */}
        <div className="md:hidden">
          {sections.map((section, index) => (
            <div key={index} className="border-b border-gray-700">
              <button
                className="w-full flex justify-between items-center py-3 text-left"
                onClick={() => toggleSection(index)}
              >
                <span className="font-semibold">{section.title}</span>
                <span
                  className={`transform transition-transform ${
                    openSection === index ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              {openSection === index && (
                <ul className="pl-4 pb-3 space-y-1">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className="hover:underline">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Logo + Legal */}
        <div className="mt-8 text-center">
          <hr className="mb-2"/>
          <img
            src="./amazon_PNG25.png"
            alt="logo"
            className="mx-auto mb-4 w-24"
          />
          <p className="text-sm text-gray-400">
            Conditions of Use & Sale &nbsp; | &nbsp; Privacy Notice &nbsp; | &nbsp; Interest-Based Ads
            <br />
            © 1996–{year}, Amazon.com, Inc. or its affiliates
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
