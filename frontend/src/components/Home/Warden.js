import React from 'react';
import warden from "../../assets/warden.png"; 
import assiwar from "../../assets/asst.warden1.png";
import assiwar2 from "../../assets/asst.warden2.png"
const Warden = () => {
  const posts = [
    {
      Name: 'Prof. Kondeti Lakshmi Vasudev',
      Dept: 'Department of Ocean Engg and Naval Architecture',
      Phone: 'Phone: +91 8939162823',
      position: ['Assistant Warden'],
      image: assiwar,
    },
    {
      Name: 'Prof. Maruthi Manoj Brundavanam',
      Dept: 'Department of Physics',
      Phone: 'Phone: +91 9800106319',
      position: ['Warden'],
      image: warden, 
    },
    {
      Name: 'Prof. Vikas Thakur',
      Dept: 'Department of Humanities and Social Sciences',
      Phone: 'Phone: +91 9418462669',
      position: ['Assistant Warden'],
      image: assiwar2, 
    },
  ];

  return (
    <section className="latest-writings px-4 mt-28 py-10 bg-slate-50">
      <div className="header text-center mb-8">
        <h2 className="text-4xl font-bold text-[#B17457]">Wardens</h2>
      </div>
      <div className="posts-container p-5  m-4 z-50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post, index) => (
          <div 
            key={index} 
            className="post-card bg-white  text-[#4A4947]  shadow-lg rounded-lg overflow-hidden leading-8 flex flex-col items-center"
          >
            <img 
              src={post.image} 
              alt={post.Name} 
              className="w-36 h-48 object-cover rounded-md mt-4"
            />
            <div className="post-content p-4 text-center">
              <h3 className="post-name text-lg font-semibold mt-2  text-[#4A4947] ">{post.Name}</h3>
              <span className="post-position inline-block text-white leading-10 bg-[#B17457]  text-sm font-normal mr-2 px-2.5 py-0.5 rounded mt-1">
                {post.position[0]} 
              </span>
              <br />
              <span className="post-dept  text-[#4A4947]  text-sm  mt-1">{post.Dept}</span>
              <p className="post-phone  text-[#4A4947]  mt-1">{post.Phone}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Warden;
