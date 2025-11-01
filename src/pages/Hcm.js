import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { useInView } from "react-intersection-observer";
import Bajrang from "../assets/hcm/hcm24-25/Bajrang.jpg"; 
import Shreyas from "../assets/hcm/hcm24-25/shreyas.jpg";
import Shreyansh from "../assets/hcm/hcm24-25/shreyansh.jpg";
import Rishikesh from "../assets/hcm/hcm24-25/Rishikesh.jpg";
import Shashi from "../assets/hcm/hcm24-25/shashi.jpg";
import Ishan from "../assets/hcm/hcm24-25/ishan.jpg";
// import Prakash from "../assets/hcm/hcm24-25/Prakash2.jpg";
import prakash from '../assets/hcm/hcm24-25/bprakash.JPG'
import Paras from "../assets/hcm/hcm24-25/Paras.jpg";
import Shobhit from "../assets/hcm/hcm24-25/s2.jpg";
import Aditya from "../assets/hcm/hcm24-25/aditya.jpg";
import Ayush from "../assets/hcm/hcm24-25/ayush1.jpg";
import Dhanush from "../assets/hcm/hcm24-25/dhanush.jpg";
import Shrirang from "../assets/hcm/hcm24-25/shri.jpg";
// import Rahul from "../assets/hcm/hcm22-23/rahul.jpg";
// import Shobhit1 from "../assets/hcm/hcm22-23/sh1.jpg";
// import Rugved from "../assets/hcm/hcm22-23/rugved.jpeg";
// import Shree from "../assets/hcm/hcm22-23/shree.jpeg";
// import Swaroop from "../assets/hcm/hcm22-23/swaroop.png";
const Card = ({
  name,
  position,
  contact,
  email,
  linkedin,
  facebook,
  image,
  inView,
}) => {
  return (
    <div
      className={`group mx-auto transform transition-transform duration-300 ${
        inView ? "hover:scale-105 opacity-100" : "opacity-0"
      } bg-white shadow-lg p-4 rounded-lg hover:shadow-2xl hover:bg-gray-100 flex flex-col items-center text-center max-w-xs`}
      style={{
        transition: "opacity 0.5s ease-out, transform 0.5s ease-out",
      }}
    >
      <img
        src={image}
        alt={`${name}'s profile`}
        className="w-64 h-56 object-cover mb-3 rounded-lg mx-auto"
      />
      <h2 className="text-lg font-bold mb-2">{name}</h2>
      <p className="text-gray-700 mb-3">{position}</p>
      <div className="space-y-2 w-full">
        <div className="flex justify-center space-x-10 mt-4">
          <a href={contact} className="text-blue-600 hover:text-blue-800">
            <FontAwesomeIcon icon={faPhone} className="text-xl" />
          </a>
          <a href={email} className="text-blue-600 hover:text-blue-800">
            <FontAwesomeIcon icon={faEnvelope} className="text-xl" />
          </a>
          <a href={linkedin} className="text-blue-600 hover:text-blue-800">
            <FontAwesomeIcon icon={faLinkedin} className="text-xl" />
          </a>
          <a href={facebook} className="text-blue-500 hover:text-blue-700">
            <FontAwesomeIcon icon={faFacebook} className="text-xl" />
          </a>
        </div>
      </div>
    </div>
  );
};

const Hcm = () => {
  const cards2024_25 = [
    {
      name: "Dhanush K S",
      position: "Hall President",
      contact: "tel: +91 9591435053",
      email: "ksdhanush85@gmail.com",
      linkedin: "#",
      instagram: "#",
      facebook: "#",
       image: Dhanush, // Replace with actual image URL
    },
    {
      name: "Shobhit Rajpoot",
      position: "Second Senate Member",
      contact: "tel: 8755816116",
      email: "rajpootshobhit09@gmail.com",
      linkedin: "https://www.linkedin.com/in/shobhit-rajpoot-349b1b229/",
      instagram: "#",
      facebook: "https://www.facebook.com/profile.php?id=100076943874362",
      image: Shobhit, // Replace with actual image URL
    },
    {
      name: "T Shreyesh Reddy",
      position: "General Secretary Mess",
      contact: "tel: 9346206902",
      email: "shreyeshreddytappati@gmail.com",
      linkedin: "https://www.linkedin.com/in/shreyesh-reddy-306b561a5/",
      instagram: "#",
      facebook: "https://www.facebook.com/profile.php?id=100014341991884",
      image: Shreyas, // Replace with actual image URL
    },
    {
      name: "Aditya Raj Hiteshi",
      position: "General Secretary Mess",
      contact: "tel: 85350 46209 ",
      email: "adityahiteshi038@gmail.com",
      linkedin: "https://www.linkedin.com/in/shreyesh-reddy-306b561a5/",
      instagram: "#",
      facebook: "https://www.facebook.com/profile.php?id=100086947165845",
      image: Aditya, // Replace with actual image URL
    },
    {
      name: "Shreyansh Mishra",
      position: "General Secretary Maintanence",
      contact: "tel: 7985587720",
      email: "shreyanshmishra2003@gmail.com",
      linkedin: "https://www.linkedin.com/in/shreyansh-mishra-0b4159256/",
      instagram: "#",
      facebook: "https://www.facebook.com/profile.php?id=100090056321010",
      image: Shreyansh, // Replace with actual image URL
    },
    {
      name: "Ayush Dubey",
      position: "General Secretary Maintanence",
      contact: "tel: 9329267131",
      email: "HIGHRISK2201@gmail.com",
      linkedin: "https://www.linkedin.com/in/ayush-dubey-1297a1256/",
      instagram: "#",
      facebook: "https://www.facebook.com/profile.php?id=100049709403663",
      image: Ayush, // Replace with actual image URL
    },
    {
      name: "Rishikesh Meena",
      position: "General Secretary Sports & Games",
      contact: "tel: 7877836109",
      email: "rishikeshmeena2027@gmail.com",
      linkedin: "https://www.linkedin.com/in/rishikesh-meena-118207252/",
      instagram: "#",
      facebook: "https://www.facebook.com/profile.php?id=100014341304141",
      image: Rishikesh, // Replace with actual image URL
    },
    {
      name: "Paras Tushar Phalak",
      position: "General Secretary Sports & Games",
      contact: "tel: 7058584027",
      email: "jparasphalak7@gmail.com",
      linkedin: "https://www.linkedin.com/in/paras-phalak/",
      instagram: "#",
      facebook: "https://www.facebook.com/paras.phalak.1",
      image: Paras, // Replace with actual image URL
    },
    {
      name: "Ishan Raj",
      position: "General Secretary Social & Cultural",
      contact: "tel: 8271569765",
      email: "ishanraj205@gmail.com",
      linkedin: "https://www.linkedin.com/in/ishanraj18/",
      instagram: "#",
      facebook: "https://www.facebook.com/profile.php?id=100087296542559",
      image: Ishan, // Replace with actual image URL
    },
    {
      name: "Bajrang Mishra",
      position: "General Secretary Social & Cultural",
      contact: "tel:7205717074",
      email: "mbajrang2003@gmail.com",
      linkedin: "https://www.linkedin.com/in/bajarang-mishra-087a94281/",
      instagram: "#",
      facebook: "https://www.facebook.com/profile.php?id=100087326361612",
      image: Bajrang, // Replace with actual image URL
    },
    {
      name: "Shrirang Elkunchwar",
      position: "General Secretary Technology",
      contact: "tel:",
      email: "shrirangelk221@gmail.com",
      linkedin: "https://www.linkedin.com/in/shrirang-elkunchwar-b17171250/",
      instagram: "#",
      facebook: "https://www.facebook.com/profile.php?id=100087886400004",
      image: Shrirang, // Replace with actual image URL
    },
    {
      name: "Shashi Bhushan",
      position: "General Secretary Students' Welfare",
      contact: "tel: 7643949963",
      email: "shashi207razz@gmail.com",
      linkedin: "https://www.linkedin.com/in/shashi-bhushan22gg10043/",
      instagram: "#",
      facebook: "https://www.facebook.com/profile.php?id=61550344795701",
      image: Shashi, // Replace with actual image URL
    },
    // {
    //   name: "Bhukya Prakash",
    //   position: "General Secretary Alumni Affairs",
    //   contact: "tel: 7989129646",
    //   email: "prakashbhukya224@gmail.com",
    //   linkedin: "https://www.linkedin.com/in/prakashbhukya/",
    //   instagram: "#",
    //   facebook: "https://www.facebook.com/prakash.bhukya.7543",
    //   image: prakash, // Replace with actual image URL
    // },
  ];
  // const cards2023_24 = [
  //   {
  //     name: "Shivesh Chaturvedi",
  //     position: "Hall President",
  //     contact: "tel: +91 9591435053",
  //     email: "shiveshchaturvediknp2019@gmail.com",
  //     linkedin: "https://www.linkedin.com/in/shivesh-chaturvedi-14ab321b3/",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/shivam.chaubey.524596",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Kaushal Kumar",
  //     position: "Second Senate Member",
  //     contact: "tel:",
  //     email: "kaushaljacksonkj@gmail.com",
  //     linkedin: "https://www.linkedin.com/in/koushal-kumar-677bb4211/",
  //     instagram: "#",
  //     facebook: "#",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Ravi Katariya",
  //     position: "General Secretary Mess",
  //     contact: "tel:+917987984891",
  //     email: "ravikatariya138@gmail.com",
  //     linkedin: "https://www.linkedin.com/in/ravi-katariya-576a45217/",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/ravi.katariya.4",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Vinit Muzalda",
  //     position: "General Secretary Mess",
  //     contact: "tel:8770670181",
  //     email: "ajaymuzalda197@gmail.com",
  //     linkedin: "https://www.linkedin.com/in/vinit-muzalda-039129216/",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/vinit.muzalda.1",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Harsh Somani",
  //     position: "General Secretary Maintanence",
  //     contact: "tel:6304282791",
  //     email: "harshsomani09@gmail.com",
  //     linkedin: "https://www.linkedin.com/in/harsh-somani-a54a88248/",
  //     instagram: "#",
  //     facebook: "#",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Priyanshu Pal",
  //     position: "General Secretary Maintanence",
  //     contact: "tel:7007974170",
  //     email: "priyanshu.pal@iitkgp.ac.in",
  //     linkedin: "https://www.linkedin.com/in/priyanshuiitkgp/",
  //     instagram: "#",
  //     facebook: "#",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Shivashankar Verma",
  //     position: "General Secretary Sports & Games",
  //     contact: "tel: 9304328824",
  //     email: "johndoe@example.com",
  //     linkedin: "https://www.linkedin.com/in/shivshankar-verma-21207b230/",
  //     instagram: "#",
  //     facebook: "#",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Shobhit Rajpoot",
  //     position: "General Secretary Sports & Games",
  //     contact: "tel: 8755816116",
  //     email: "rajpootshobhit09@gmail.com",
  //     linkedin: "https://www.linkedin.com/in/shobhit-rajpoot-349b1b229/",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/profile.php?id=100076943874362",
  //     image: Shobhit, // Replace with actual image URL
  //   },
  //   {
  //     name: "Dhanush K S",
  //     position: "General Secretary Social & Cultural",
  //     contact: "tel: 9591435053",
  //     email: "ksdhanush85@gmail.com",
  //     linkedin: "#",
  //     instagram: "#",
  //     facebook: "#",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Rahul Rajwar",
  //     position: "General Secretary Social & Cultural",
  //     contact: "tel: 8092573150",
  //     email: "rahulbilturajwar@gmail.com",
  //     linkedin: "https://www.linkedin.com/in/rahul-rajwar/",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/profile.php?id=100075367965307",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Deepak Kumar",
  //     position: "General Secretary Technology",
  //     contact: "tel: 6376476955",
  //     email: "deepak@kgpchain.org",
  //     linkedin: "https://www.linkedin.com/in/deepak-kumar-singh-951063299/",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/profile.php?id=100014656029843",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Prabaha Das",
  //     position: "General Secretary Technology",
  //     contact: "tel:+91 75479 76339",
  //     email: "probaho.chakraborty@yahoo.com",
  //     linkedin: "https://www.linkedin.com/in/prabaha/",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/prabaha.das.23",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Amandeep Randa",
  //     position: "General Secretary Social Welfare",
  //     contact: "tel: 9630714341",
  //     email: "johndoe@example.com",
  //     linkedin: "https://www.linkedin.com/in/amandeep-randa-149833228/",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/amandeep.rana.5855",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Prabhudutta Nayak",
  //     position: "General Secretary Alumni Affairs",
  //     contact: "tel: 7735493972",
  //     email: "prabhuduttanayak2002@gmail.com",
  //     linkedin: "https://www.linkedin.com/in/prabhu2002/",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/profile.php?id=100005228655434",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   // Add more cards here
  //   // Add more cards here...
  // ];
  // const cards2022_23 = [
  //   {
  //     name: "Palli Sai Swaroop Reddy",
  //     position: "Hall President",
  //     contact: "tel: +91 9591435053",
  //     email: "saiswaroopreddy2002@gmail.com",
  //     linkedin: "https://www.linkedin.com/in/swaroop-154467190/",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/sai.swaroop.reddy.18",
  //     image:Swaroop, // Replace with actual image URL
  //   },
  //   {
  //     name: "Shobit Narayan Tripathi",
  //     position: "Second Senate Member",
  //     contact: "+91 12345767",
  //     email: "shobhitmbd93@gmail.com",
  //     linkedin: "https://www.linkedin.com/in/shobhit-narayan-tripathi/",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/shobhitnarayan.tripathi",
  //     image: Shobhit1, // Replace with actual image URL
  //   },
  //   {
  //     name: "Rahul Singh",
  //     position: "General Secretary Mess",
  //     contact: "+91 12345767",
  //     email: "rsingh@bidgely.com",
  //     linkedin: "https://www.linkedin.com/in/rahul-singh-64a89022a/",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/profile.php?id=100056457352597",
  //     image: Rahul, // Replace with actual image URL
  //   },
  //   {
  //     name: "Abdul Sadiq",
  //     position: "General Secretary Mess",
  //     contact: "+91 12345767",
  //     email: "johndoe@example.com",
  //     linkedin: "#",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/sadiq.chaudhary.104",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Adarsh Agarwal",
  //     position: "General Secretary Maintanance",
  //     contact: "+91 12345767",
  //     email: "jadarshrpr@gmail.com",
  //     linkedin: "https://www.linkedin.com/in/adarsh-ag/",
  //     instagram: "#",
  //     facebook: "#",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Rahul Barman",
  //     position: "General Secretary Maintanance",
  //     contact: "+91 12345767",
  //     email: "johndoe@example.com",
  //     linkedin: "#",
  //     instagram: "#",
  //     facebook: "#",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Tejavath Ajith",
  //     position: "General Secretary Sports & Games",
  //     contact: "+91 12345767",
  //     email: "johndoe@example.com",
  //     linkedin: "#",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/ajitabhi6958",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Challagulla Sai Siddardha",
  //     position: "General Secretary Social & Cultural",
  //     contact: "+91 12345767",
  //     email: "johndoe@example.com",
  //     linkedin: "#",
  //     instagram: "#",
  //     facebook: "#",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Bhokarikar Rugved Shailesh",
  //     position: "General Secretary Technology",
  //     contact: "123-456-7890",
  //     email: "johndoe@example.com",
  //     linkedin: "#",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/rugved.bhokarikar",
  //     image: Rugved, // Replace with actual image URL
  //   },
  //   {
  //     name: "Chate Shreekrishna LaxmanRao",
  //     position: "General Secretary Technology",
  //     contact: "123-456-7890",
  //     email: "johndoe@example.com",
  //     linkedin: "#",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/profile.php?id=100057127480040",
  //     image: Shree, // Replace with actual image URL
  //   },
  //   {
  //     name: "Arnab Das",
  //     position: "General Secretary Social Welfare",
  //     contact: "123-456-7890",
  //     email: "johndoe@example.com",
  //     linkedin: "#",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/profile.php?id=100093130839622",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   {
  //     name: "Shah Param Tarak",
  //     position: "General Secretary Alumni Affairs",
  //     contact: "123-456-7890",
  //     email: "johndoe@example.com",
  //     linkedin: "#",
  //     instagram: "#",
  //     facebook: "https://www.facebook.com/hash.param",
  //     image: "https://via.placeholder.com/150", // Replace with actual image URL
  //   },
  //   // Add more cards here
  //   // Add more cards here...
  // ];

  return (
    <div className="mt-24 mb-14 px-4">
      {/* Hall Council Members 2024-2025 */}
      <h1 className="text-2xl font-bold text-center mb-10 transform transition duration-500 ease-in-out leBlurIn gradient-text">
        Hall Council Members 2024-2025
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {cards2024_25.map((card, index) => (
          <CardWrapper key={index}>
            <Card
              name={card.name}
              position={card.position}
              contact={card.contact}
              email={card.email}
              linkedin={card.linkedin}
              facebook={card.facebook}
              image={card.image}
            />
          </CardWrapper>
        ))}
      </div>

      {/* Hall Council Members 2023-2024 */}
      {/* <h1 className="text-2xl font-bold text-center mt-36 mb-10 transform transition duration-500 ease-in-out leBlurIn ">
        Hall Council Members 2023-2024
      </h1> */}
      {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {cards2023_24.map((card, index) => (
          <CardWrapper key={index}>
            <Card
              name={card.name}
              position={card.position}
              contact={card.contact}
              email={card.email}
              linkedin={card.linkedin}
              facebook={card.facebook}
              image={card.image}
            />
          </CardWrapper>
        ))}
      </div> */}

      {/* Hall Council Members 2022-2023 */}
      {/* <h1 className="text-2xl font-bold text-center mt-36 mb-10 transform transition duration-500 ease-in leBlurIn ">
        Hall Council Members 2022-2023
      </h1> */}
      {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {cards2022_23.map((card, index) => (
          <CardWrapper key={index}>
            <Card
              name={card.name}
              position={card.position}
              contact={card.contact}
              email={card.email}
              linkedin={card.linkedin}
              facebook={card.facebook}
              image={card.image}
            />
          </CardWrapper>
        ))}
      </div> */}
    </div>
  );
};

const CardWrapper = ({ children }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5, // Trigger when 10% of the element is visible
  });

  return (
    <div
      ref={ref}
      className={`transform transition-all ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {React.cloneElement(children, { inView })}
    </div>
  );
};

export default Hcm;
