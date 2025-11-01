import React from 'react';

const Developers = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center">
      {/* Title Section */}
      <h1 className="text-5xl font-bold mb-4 transition duration-700 ease-in-out transform hover:scale-110">
        Meghnad Saha Hall of Residence
      </h1>
      <p className="text-lg mb-6 text-center">
        Meghnad Saha Hall of Residence, IIT Kharagpur, West Bengal, 721302
        <br />
        Security/Office Phone: +91 3222-2-811-80/82
      </p>

      {/* Divider */}
      <div className="w-3/4 border-b-2 border-white my-6"></div>

      {/* Website Developers Title */}
      <h2 className="text-4xl font-semibold mb-6 transition duration-700 ease-in-out transform hover:scale-110">
        Website Developers
      </h2>

        {/* Left Column */}
        <div>
          <p className="font-bold text-lg mb-4 hover:scale-105 transform transition duration-500">
            Bhukya Prakash (22GG10014)
          </p>
        </div>
    </div>
  );
};

export default Developers;
