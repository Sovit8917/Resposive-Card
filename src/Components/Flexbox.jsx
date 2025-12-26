import React from "react";

const members = [
  {
    name: "Sovit Lenka",
    role: "Frontend Developer",
    img: "https://images.pexels.com/photos/23990941/pexels-photo-23990941.jpeg",
  },
  {
    name: "Amit Kumar",
    role: "Backend Developer",
    img: "https://images.pexels.com/photos/8303365/pexels-photo-8303365.jpeg",
  },
  {
    name: "Rahul Sharma",
    role: "Full Stack Developer",
    img: "https://images.pexels.com/photos/7681297/pexels-photo-7681297.jpeg",
  },
  {
    name: "Priya Singh",
    role: "UI/UX Designer",
    img: "https://images.pexels.com/photos/29811333/pexels-photo-29811333.jpeg",
  },
  {
    name: "Neha Patel",
    role: "React Developer",
    img: "https://images.pexels.com/photos/28765876/pexels-photo-28765876.jpeg",
  },
  {
    name: "Rohit Das",
    role: "Node.js Developer",
    img: "https://images.pexels.com/photos/5337778/pexels-photo-5337778.jpeg",
  },
  {
    name: "Anjali Verma",
    role: "Software Engineer",
    img: "https://images.pexels.com/photos/7813769/pexels-photo-7813769.jpeg",
  },
  {
    name: "Vikas Mishra",
    role: "DevOps Engineer",
    img: "https://images.pexels.com/photos/7423419/pexels-photo-7423419.jpeg",
  },
  {
    name: "Sneha Roy",
    role: "QA Engineer",
    img: "https://images.pexels.com/photos/6092251/pexels-photo-6092251.jpeg",
  },
  {
    name: "Arjun Malhotra",
    role: "Mobile App Developer",
    img: "https://images.pexels.com/photos/11091438/pexels-photo-11091438.jpeg",
  },
];

function Flexbox() {
  return (
    <div className="min-h-screen p-10 bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      
      {/* Heading */}
      <h1 className="text-4xl font-bold text-center text-white mb-12">
        Meet Our Team
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
        {members.map((member, idx) => (
          <div
            key={idx}
            className="
              bg-white/10
              backdrop-blur-lg
              border border-white/20
              rounded-2xl
              p-6
              text-center
              shadow-xl
              transition
              duration-300
              hover:scale-105
              hover:bg-white/20
            "
          >
            {/* Image */}
            <img
              src={member.img}
              alt={member.name}
              className="
                w-36
                h-44
                object-cover
                rounded-xl
                mx-auto
                mb-4
              "
            />

            {/* Text */}
            <h2 className="text-lg font-semibold text-white">
              {member.name}
            </h2>
            <p className="text-gray-300 text-sm mt-1">
              {member.role}
            </p>

            {/* Button */}
            <div className="flex gap-2 ">
            <button
              className="
                mt-4
                px-4 py-1
                bg-white/10
                backdrop-blur-md
                text-white
                border border-white/20
                rounded-xl
                shadow-lg
                transition
                duration-300
                hover:bg-white/30
                hover:scale-105
                active:scale-95
              "
            >
              View Profile
            </button>
                        <button
              className="
                mt-4
                px-4 py-1
                bg-white/10
                backdrop-blur-md
                text-white
                border border-white/20
                rounded-xl
                shadow-lg
                transition
                duration-300
                hover:bg-white/30
                hover:scale-105
                active:scale-95
              "
            >
              Contact
            </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Flexbox;
