import React, { useState, useEffect } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import Logo from "../../assets/MS_HALL_Logo.png";
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleNav = () => {
    setNav(!nav);
  };

  // Scroll listener to detect if the page has scrolled beyond 50px
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = [
    { id: 1, text: "Home", link: "/" },
    { id: 2, text: "Events", link: "/events" },
    { id: 3, text: "GC", link: "/gc" },
    { id: 4, text: "Gallery", link: "/gallery" },
    { id: 5, text: "Notices", link: "/notices" },
    { id: 6, text: "Contacts", link: "/contacts" },
    { id: 7, text: "HCM", link: "/hcm" },
  ];

  return (
    <div
      className={`fixed w-full top-0 z-50 transition-all duration-300 ease-in-out 
      ${scrolled
        ? "backdrop-blur-md bg-white/70 shadow-lg" // Glassy effect when scrolled
        : "bg-transparent"}`}
    >
      <div className="max-w-[1240px] mx-auto px-4 flex justify-between items-center h-20">
        {/* Logo Section */}
        <Link to="/" className="flex items-center">
          <img src={Logo} alt="MS Hall Logo" className="h-10 w-auto mr-3" />
          <h1 className="text-xl font-bold text-[#B17457]">
            Meghnad Saha Hall of Residence
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex">
          {navItems.map((item) => (
            <li key={item.id} className="p-6 cursor-pointer mx-auto duration-300 relative group">
              <Link to={item.link}>
                {item.text}
                {/* Underline Animation */}
                <span className="absolute left-0 bottom-3 w-0 h-[2px] bg-[#B17457] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div onClick={handleNav} className="block md:hidden">
          {nav ? <AiOutlineClose size={20} /> : <AiOutlineMenu size={20} />}
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed md:hidden top-0 left-0 w-[60%] h-full border-r border-[#B17457] bg-[#FAF7F0] transform transition-transform duration-500 ease-in-out ${
            nav ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <h1 className="text-2xl font-bold text-[#B17457] m-4">
            Meghnad Saha Hall of Residence
          </h1>
          <ul>
            {navItems.map((item) => (
              <li
                key={item.id}
                className="p-4 border-b text-[#4A4947] border-gray-600 rounded-xl hover:bg-[#B17457] duration-300 hover:text-white cursor-pointer"
              >
                <Link to={item.link} onClick={() => setNav(false)}>
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
