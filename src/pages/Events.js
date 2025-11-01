import React, { useState, useEffect } from "react";
import Illumination from "../assets/Events/Illu/Illu.jpg"; // Ensure the image exists here
import MSPL from "../assets/Events/MSPL/DSC01594.png";
import MSVL from "../assets/Events/MSVL/IMG_8992.png";
import Maitree from "../assets/Events/Maitree/Maitree.jpg";
import clean from "../assets/Events/Swacch/clean.jpg";
import independence from "../assets/Events/Independence/Independence.jpg";
import teacher from "../assets/Events/TeachersDay/teachers.jpg";
import ganesh from "../assets/Events/Ganesh Puja/Ganesh_Puja.jpg";
import jan from "../assets/Events/Janmastami/Janmastami.JPG";
import LoadingSpinner from "../components/LoadingSpinner";

const events = [
  {
    name: "Illumination & Rangoli",
    description: "Festival of lights",
    image: Illumination,
  },
  {
    name: "MSPL",
    description: "Meghnad Saha Premier League",
    image: MSPL,
  },
  {
    name: "MSVL",
    description: "Meghnad Saha Volley Ball League",
    image: MSVL,
  },
  {
    name: "Maitree",
    description: "Cricket | Foot Ball | Chess",
    image: Maitree,
  },
  {
    name: "Independence Day",
    description: "Rangoli competition",
    image: independence,
  },
  {
    name: "Teachers Day",
    description: "Rangoli competition",
    image: teacher,
  },
  {
    name: "Swachh Bharat",
    description: "Cleanliness Drive",
    image: clean,
  },
  {
    name: "Janmastami",
    description: "Rangoli competition",
    image: jan,
  },
  {
    name: "Ganesh Puja",
    description: "Rangoli competition",
    image: ganesh,
  },
];

const Events = () => {
  const [loading, setLoading] = useState(true);

  // Simulate loading time for data fetching (or replace with actual data fetch)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // Simulate a 2-second load time
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="bg-gray-100 py-10 ">
      <h2 className="text-4xl font-bold text-center mt-20 mb-12">Events</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-5">
        {events.map((event, index) => (
          <div
            key={index}
            className="relative group rounded-xl shadow-lg overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl"
          >
            <img
              className="w-full h-56 object-cover transition duration-500 transform group-hover:scale-110"
              src={event.image}
              alt={event.name}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 transition duration-500 group-hover:translate-y-2 transform">
              <h3 className="text-2xl font-bold text-white">{event.name}</h3>
              {/* <p className="text-white mt-2">{event.description}</p> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
