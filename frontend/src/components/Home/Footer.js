import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Logo from "../../assets/MS_HALL_Logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLinkedin,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";
import {
  faMapMarkerAlt,
  faPhone,
  faEnvelope,
  faGlobe,
} from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  const navigate = useNavigate();

  const handleLinkClick = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const fadeInUp = {
    initial: { y: 30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.5 }
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-400 py-16 relative overflow-hidden">
      <div className="container mx-auto px-6 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo and Hall Info Section */}
          <motion.div 
            className="space-y-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="flex items-center space-x-4 group">
              <div className="w-20 h-20 rounded-full ring-2 ring-yellow-500 p-1 transform group-hover:scale-105 transition-all duration-300">
                <img
                  src={Logo}
                  alt="MS Hall Logo"
                  className="w-full h-full rounded-full"
                />
              </div>
              <div>
                <h2 className="text-white text-xl font-bold">
                  Meghnad Saha Hall
                </h2>
                <p className="text-yellow-500 text-sm italic mt-1">
                  Ubi Concordia Ibi Victoria
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              "Where there is unity, there is victory"
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            className="space-y-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h3 className="text-white text-lg font-bold relative">
              Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-yellow-500"></span>
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'Events', path: '/events' },
                { name: 'GC', path: '/gc' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Contacts', path: '/contacts' },
                { name: 'HCM', path: '/hcm' }
              ].map((item) => (
                <li key={item.name} className="group">
                  <Link
                    to={item.path}
                    onClick={() => handleLinkClick(item.path)}
                    className="flex items-center space-x-2 hover:text-yellow-500 transition-colors duration-300"
                  >
                    <span className="w-0 group-hover:w-3 h-0.5 bg-yellow-500 transition-all duration-300"></span>
                    <span className="relative">
                      {item.name}
                      <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Location */}
          <motion.div 
            className="space-y-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h3 className="text-white text-lg font-bold relative">
              Location
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-yellow-500"></span>
            </h3>
            <p className="text-gray-400">
              Indian Institute of Technology Kharagpur - 721302
              <br />
              West Bengal, India
            </p>
            <div className="space-y-4">
              <h3 className="text-white text-lg font-bold mt-8">Follow Us</h3>
              <div className="flex space-x-4">
                {[
                  { icon: faInstagram, link: "https://www.instagram.com/msh.iitkgp/?next=%2F" },
                  { icon: faFacebook, link: "https://www.facebook.com/people/Meghnad-Saha-Hall-of-ResidenceIIT-Kharagpur/100048064886184/" },
                  { icon: faLinkedin, link: "https://in.linkedin.com/company/meghnad-saha-hall-of-residence-indian-institute-of-technology-kharagpur" }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-2 rounded-full hover:bg-yellow-500 hover:text-white transform hover:scale-110 transition-all duration-300"
                  >
                    <FontAwesomeIcon icon={social.icon} size="lg" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            className="space-y-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h3 className="text-white text-lg font-bold relative">
              Contact Us
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-yellow-500"></span>
            </h3>
            <div className="space-y-4">
              {[
                { icon: faMapMarkerAlt, text: "MS Hall", link: "https://maps.app.goo.gl/ePFhJbSHnzH6okvYA" },
                { icon: faPhone, text: "+91-3222-281180" },
                { icon: faEnvelope, text: "mshall@iitkgp.ac.in" },
                { icon: faGlobe, text: "www.iitkgp.ac.in", link: "https://www.iitkgp.ac.in/" }
              ].map((item, index) => (
                <div key={index} className="group flex items-center space-x-3">
                  <FontAwesomeIcon
                    icon={item.icon}
                    className="text-yellow-500 group-hover:scale-125 transition-transform duration-300"
                  />
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-yellow-500 transition-colors duration-300"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Copyright */}
      <motion.div 
        className="mt-16 pt-8 border-t border-gray-800"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-center text-sm">
          Copyright © {new Date().getFullYear()} Meghnad Saha Hall of Residence. All Rights Reserved.
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;