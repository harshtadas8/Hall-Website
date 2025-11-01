import React from "react";
import { motion } from "framer-motion";

const Gc = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  const Section = ({ title, items }) => (
    <motion.div
      className="mb-12 bg-white rounded-xl shadow-lg overflow-hidden"
      variants={itemVariants}
    >
      <h2 className="text-2xl font-bold mb-4 bg-[#B17457] text-white p-4">
        {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-[#FAF7F0]">
        {items.map((item, index) => (
          <motion.div
            key={index}
            className="p-4 bg-[#FAF7F0] rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h3 className="text-xl font-semibold mb-2 text-[#B17457]">
              {item.title}
            </h3>
            <ul className="ml-6 text-[#4A4947] space-y-2">
              {item.events.map((event, idx) => (
                <li key={idx} className="hover:text-[#B17457] font-semibold transition duration-300">
                  {event}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const sections = [
    {
      title: "Technology",
      items: [
        {
          title: "Knowledge Cup",
          events: ["Biz Quiz", "Tech Quiz", "Maths Olympiad"],
        },
        {
          title: "Application Cup",
          events: ["Product Management", "Case Study", "Open Soft"],
        },
        {
          title: "Innovation Cup",
          events: ["Product Design", "Ad Design", "Hardware Modelling"],
        },
        { title: "Strategy Cup", events: ["Data Analytics"] },
      ],
    },
    {
      title: "Social and Culture",
      items: [
        {
          title: "Fine Arts Cup",
          events: [
            "Cartooning",
            "Collaging",
            "Postering",
            "Sketching",
            "Thermocol and Clay Modelling",
          ],
        },
        {
          title: "Literary Cup",
          events: [
            "Debate",
            "Bengali Elocution",
            "English Elocution",
            "Hindi Elocution",
            "General Quiz",
            "What's The Good Word?",
          ],
        },
        {
          title: "Entertainment Cup",
          events: [
            "Eastern Vocals",
            "Eastern Instrumentals",
            "Eastern Groups",
            "Western Vocals",
            "Western Instrumentals",
            "Western Groups",
          ],
        },
        {
          title: "Dramatics Cup",
          events: [
            "Dumb Charades",
            "Choreography",
            "Hindi Dramatics",
            "English Dramatics",
            "Bengali Dramatics",
          ],
        },
      ],
    },
    {
      title: "Sports and Games",
      items: [
        {
          events: ["Athletics", "Football", "Cricket", "Hockey", "Water Polo"],
        },
        {
          events: [
            "Badminton",
            "Squash",
            "Lawn Tennis",
            "Table Tennis",
            "Bridge",
          ],
        },
        {
          events: [
            "Aquatics",
            "Basketball",
            "Volleyball",
            "Weight Lifting",
            "Chess",
          ],
        },
      ],
    },
  ];

  return (
    <motion.div
      className="container mx-auto p-6 mt-16 bg-[#FAF7F0]"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.h1
        className="text-3xl font-bold cssanimation lePushReleaseFrom sequence text-center mb-12 text-[#B17457]"
        initial={{ opacity: 0, scale: 3 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.5 }}
        transition={{ duration: 1 }} // Adjust duration as needed
      >
        General Championship
      </motion.h1>

      {sections.map((section, index) => (
        <Section key={index} title={section.title} items={section.items} />
      ))}
    </motion.div>
  );
};

export default Gc;
