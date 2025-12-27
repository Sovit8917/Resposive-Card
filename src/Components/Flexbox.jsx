import React, { useEffect, useState } from "react";

const members = [
  {
    name: "Sidhart Singh",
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
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("Theme") === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("Theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("Theme", "light");
    }
  }, [isDark]);
  return (
    <div
      className="
      min-h-screen `bg-gradient-to-br` from-gray-300 via-slate-50 to-gray-300 `dark:bg-gradient-to-br`
      dark:from-gray-900
      dark:via-gray-800
      dark:to-gray-900
      p-10"
    >
      {/* Heading */}
      <div
        className="
      flex 
      justify-around 
      items-center 
      mb-3"
      >
        <h1 
        className="
        text-4xl 
        font-bold 
        text-center 
        w-full 
        dark:text-gray-200 
        text-gray-900 
        mb-5"
        >
          Meet Our Team
        </h1>
        <button
          onClick={() => {
            setIsDark(!isDark);
          }}
          className="
           px-6 py-2 text-sm font-medium rounded-lg border transition
           bg-gray-900 text-white border-gray-900
           hover:bg-gray-700

           dark:bg-gray-100 dark:text-gray-900 dark:border-gray-200
           dark:hover:bg-gray-200"
        >
        {isDark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {members.map((member, idx) => (
          <div
            key={idx}
            className="
              bg-white
              dark:bg-gray-900
              rounded-2xl
              p-6
              text-center
              shadow-md
              border border-gray-200
              transition
              duration-300
              hover:shadow-xl
              hover:-translate-y-1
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
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-200">
              {member.name}
            </h2>
            <p className="text-gray-500 dark:text-gray-300 text-sm mt-1">
              {member.role}
            </p>

            {/* Buttons */}
            <div className="flex justify-center gap-3 mt-5">
              <button
                className="
                  px-4 py-1.5
                  text-sm
                  text-gray-700
                  dark:bg-gray-100
                  dark:text-gray-800
                  border border-gray-300
                  rounded-lg
                  transition
                  hover:bg-gray-900
                  hover:text-white
                "
              >
                View Profile
              </button>

              <button
                className="
                  px-4 py-1.5
                  text-sm
                  text-white
                  bg-gray-900
                  dark:bg-gray-100
                  dark:text-gray-800
                  rounded-lg
                  transition
                  hover:bg-gray-700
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
