import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Importing the images
// import illu from '../assets/illu.jpg';
// import rangoli from '../assets/rangoli.jpg';
import msplcric from "../assets/msplcric.JPG";
// import chess from '../assets/chessmspl.JPG';
import matki from "../assets/matki.JPG";
import grouphanditower from "../assets/grouptowerhandi1.JPG";
import illu24 from "../assets/Events/illu 2024.jpg";
import illu241 from "../assets/Events/illu241.jpg";
import illu242 from "../assets/Events/illu242.jpg";
import ganeshpuja from "../assets/ganeshpujagroup.jpg";
import grouphandiphoto from "../assets/grouphandi.JPG";
import teachday from "../assets/teachday.jpg";
import rangoli1 from "../assets/Events/rang1.jpg";
import rangoli2 from "../assets/Events/rang2.jpg";
import rangoli3 from "../assets/Events/rang3.jpg";

const images = [
  { src: illu24, alt: "Illumination 2024-25" },
  { src: illu241, alt: "Illumination 2024-25" },
  { src: illu242, alt: "Illumination 2024-25" },
  { src: rangoli1, alt: "Rangoli 24" },
  { src: rangoli2, alt: "Rangoli 24" },
  { src: rangoli3, alt: "Rangoli 24" },
  { src: ganeshpuja, alt: "Ganesh Puja" },
  { src: msplcric, alt: "MSPL Cricket" },
  // { src: chess, alt: 'MSPL Chess' },
  { src: teachday, alt: "Teacher Day" },
  { src: matki, alt: "Janmashtami" },
  { src: grouphanditower, alt: "Janmashtami" },
  { src: grouphandiphoto, alt: "Janmashtami" },

  // { src: h1, alt: 'Hostel Image 1' },
  // { src: h2, alt: 'Hostel Image 2' },
  // { src: h5, alt: 'Hostel Image 5' },
  // { src: matki, alt: 'Janmashtami' },    //yala mi comment kela
  // { src: h9, alt: 'Hostel Image 9' },
  // { src: illu24, alt: 'Hostel Image 12' },      //yala mi comment kela

  // { src: h1, alt: 'Hostel Image 1' },
  // { src: h2, alt: 'Hostel Image 2' },
  // { src: h5, alt: 'Hostel Image 5' },
  // { src: matki, alt: 'Janmashtami' },      //yala mi comment kela
  // { src: h9, alt: 'Hostel Image 9' },
  // { src: illu24, alt: 'Hostel Image 12' },     //yala mi comment kela

  //  { src: illu24, alt: 'Hostel Image 1' },
  //  { src: illu24, alt: 'Hostel Image 2' },
  // { src: illu24, alt: 'Hostel Image 5' },
  // { src: matki, alt: 'Janmashtami' },
  //  { src: illu24, alt: 'Hostel Image 9' },
  // { src: illu24, alt: 'Hostel Image 12' },
];

const ImageCard = ({ src, alt, index }) => {
  const { ref, inView } = useInView({
    threshold: 0.2, // Trigger animation when 20% of the element is in view
    triggerOnce: true, // Trigger animation only once
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9, y: 20 }} // Start off-screen
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        ease: "easeOut",
        delay: index * 0.1, // Stagger the animation
      }} // Smooth transition
      className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        {/* Optional: Add a caption or overlay content here */}
      </div>
    </motion.div>
  );
};

const Gallery = () => {
  return (
    <div className="min-h-screen mt-20 p-5 bg-[#FAF7F0]">
      <h1 className="text-4xl font-bold text-center text-[#B17457] mb-10 shockInLeft">
        Gallery
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image, index) => (
          <ImageCard
            key={index}
            src={image.src}
            alt={image.alt}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
