import React, { useState } from "react";
import messMenuPdf from "../assets/Menu.pdf"; // Import the PDF file

const noticesData = [
  {
    id: 3,
    title: "Mess Menu",
    date: "October 2024",
    category: "General",
    description: "MS September Menu",
    pdfUrl: messMenuPdf, // Link to the PDF file for Mess Menu
  },
];

const Notices = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredNotices = noticesData.filter((notice) => {
    return (
      (selectedCategory === "All" || notice.category === selectedCategory) &&
      notice.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="container mx-auto px-4 py-16 mt-20">
      {/* Header Section */}
      <h1 className="text-4xl font-extrabold text-center mb-4 text-gray-800">Latest Notices</h1>
      <p className="text-center text-gray-500 mb-8 font-medium">
        Stay up to date with the latest updates and important information.
      </p>

      {/* Search and Filter Section */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
        <input
          type="text"
          placeholder="Search notices..."
          className="w-full md:w-1/2 p-3 rounded-lg shadow-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="flex space-x-2">
          {["All", "Academic", "General"].map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-lg shadow-md font-semibold transition-all ${
                selectedCategory === category
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Notice Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredNotices.length > 0 ? (
          filteredNotices.map((notice) => (
            <div
              key={notice.id}
              className="p-6 border rounded-2xl shadow-lg bg-gradient-to-r from-white to-blue-50 hover:from-blue-50 hover:to-blue-100 transition-transform transform hover:scale-105"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-3">{notice.title}</h2>
              <p className="text-sm text-gray-500 font-medium">{notice.date}</p>
              <p className="mt-4 text-gray-600">{notice.description}</p>

              {/* Conditional rendering for notices with a PDF */}
              {notice.pdfUrl ? (
                <a
                  href={notice.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block text-blue-600 font-semibold underline hover:text-blue-700 transition-all"
                >
                  View PDF
                </a>
              ) : (
                <button className="mt-6 text-blue-500 hover:text-blue-700 transition-all font-semibold">Read More</button>
              )}
            </div>
          ))
        ) : (
          <p className="text-gray-500 font-semibold">No notices found.</p>
        )}
      </div>
    </div>
  );
};

export default Notices;
