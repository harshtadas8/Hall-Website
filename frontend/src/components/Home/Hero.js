import React, { useEffect, useState } from "react";
import Image1 from "../../assets/h1.jpg";
import Image2 from "../../assets/h7.jpg";
import Image3 from "../../assets/h5.jpg";
import Image4 from "../../assets/h9.jpg";
import MS from "../../assets/about-img.jpg";

// Array of images for background slideshow
const images = [Image1, Image2, Image3, Image4];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* --------------------   Hero section ---------------------------*/}
      <div className="relative w-full h-screen overflow-hidden pt-16 z-0">
        {/* Background Images */}
        <div className="absolute inset-0 transition-opacity duration-500">
          {images.map((image, index) => (
            <div
              key={index}
              className={`w-full h-full absolute transition-all duration-1000 ease-in-out transform ${
                index === currentIndex
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-110"
              }`}
            >
              <img
                src={image}
                alt={`Slide ${index + 1}`}
                className="object-cover w-full h-full"
              />
            </div>
          ))}
        </div>

        {/* Light pink filter overlay */}
        <div className="absolute inset-0 bg-pink-300 bg-opacity-30"></div>

        {/* Hero Text Section */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white">
          <h1 className="text-6xl font-extrabold">#Yo_MS</h1>
          <p className="text-3xl italic font-semibold mt-2">
            "Ubi Concordia ibi Victoria"
          </p>
        </div>
      </div>

      {/* ------------------------------------------- About Hall ----------------------------- */}
      <div className="max-w-8xl mx-auto p-6">
        {/* Main card container */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Content section */}
            <div className="p-8 lg:p-12 space-y-8">
              {/* Header with decorative element */}
              <div className="relative mb-4">
                <div className="absolute -left-4 top-0 h-16 w-2 bg-orange-600 rounded-r-lg" />
                <p className="mx-3 font-semibold">Welcome</p>
                <h2 className="text-4xl font-bold text-gray-800 pl-2">
                  Pride Of MSH
                </h2>
              </div>

              {/* Main content */}
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Everybody likes a winner, and it's not just that they're
                  winners. It's the way they secure the win, the near-heroic
                  feats that allow them to come out on top, the hours of hard
                  work, dedication, and discipline that make them winners. They
                  are the ones we look up to, from the athletes we idolize to
                  the hard-working entrepreneurs we admire. You can go the
                  distance, you can run the mile, you can walk straight through
                  hell with a smile. <br />
                  You can be a hero, you can get the gold, breaking all the
                  records they thought never could be broken. Do it for your
                  people, do it for your pride. How will you ever know if you
                  never even try?
                </p>

                {/* Motto section */}
                <div className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl">
                  <span className="text-3xl text-orange-600">"</span>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      Hall Motto
                    </h3>
                    <p className="text-gray-600 italic font-serif">
                      Ubi Concordia Ibi Victoria
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      "Where there is unity, there is victory"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image section */}
            <div className="relative h-full min-h-[400px] lg:min-h-full">
              <div className="absolute inset-0 p-6">
                <div className="relative h-full w-full overflow-hidden rounded-xl">
                  <img
                    src={Image1}
                    alt="Meghnad Saha Hall"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                  {/* Decorative overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#FAF7F0] to-[#EFE7DD] text-[#4A4947] z-10 relative top-3 rounded-xl shadow-sm overflow-hidden flex flex-col p-4 lg:flex-row my-10 transition-all duration-300 transform hover:-translate-y-1 animate-surf-slow">
        {/* Left section with the image */}
        <div className="flex justify-center items-center h-64 lg:h-auto lg:w-1/2  overflow-hidden rounded-xl">
          <img
            src={MS}
            alt="Meghnad Saha"
            className="w-auto rounded-lg h-full object-cover p-3 "
          />
        </div>

        {/* Right section with content */}
        <div className="p-6 lg:p-10 w-full lg:w-1/2 space-y-4">
          <div className="flex justify-between items-center">
            <span className="bg-[#B17457] text-white text-xs uppercase px-3 py-1 rounded-full shadow-md">
              Indian Scientist
            </span>
            <span className="text-sm text-gray-500 font-semibold">
              1893 - 1956
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-[#B17457] hover:text-[#D8D2C2] transition-colors duration-300 animate-surf-slow">
            Shree Meghnad Saha
          </h2>

          <p className="mt-2 text-[#4A4947] leading-8 tracking-wide animate-surf-fade">
            Meghnad Saha was an Indian astrophysicist known for developing the
            Saha Ionization Equation, which explains the thermal ionization of
            elements and is fundamental in astrophysics. His work helped shape
            the understanding of stellar spectra.
          </p>

          <p className="mt-2 text-[#4A4947] leading-8 tracking-wide animate-surf-fade">
            In addition to his scientific achievements, Saha was elected to the
            Parliament of India in 1952, where he contributed to the advancement
            of science and education policies.
          </p>

          <a
            href="https://en.wikipedia.org/wiki/Meghnad_Saha"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 px-4 py-2 font-semibold"
          >
            Read More
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
