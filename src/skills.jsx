import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaBook,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiTypescript,
  SiReactquery,
} from "react-icons/si";

import { IoIosPaper } from "react-icons/io";

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-500" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
  { name: "React", icon: <FaReact className="text-blue-400" /> },
  { name: "React Query", icon: <SiReactquery className="text-pink-500" /> },
  { name: "Zustand", icon: <IoIosPaper className="text-gray-600" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" /> },
  {
    name: "Next.js",
    icon: (
      <img
        src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg"
        alt="Next.js"
        className="w-40 h-40"
      />
    ),
  },
  { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
  { name: "GitHub", icon: <FaGithub className="text-gray-300" /> },
];

export default function Skills() {
  return (
    <section id="skills" className="w-full bg-black text-white py-16 my-4 ">
      <div className=" mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-6 uppercase flex items-center justify-center">
          <FaBook className="mr-2 text-teal-400 text-2xl" />
          My Skills
        </h2>
        <p className="text-lg text-center mb-12">
          Here are the technologies I use to build modern web applications:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 place-items-center gap-7 ">
          {skills.map((skill, index) => (
            <div key={index} className="flex flex-col p-5 items-center justify-center gap-5 text-center hover:scale-105 transition-all duration-300 bg-[#171717]  w-72 h-72 rounded-3xl shadow-[0_4px_13px_rgba(0,213,190,0.5)]">
              <div className="text-[140px] ">{skill.icon}</div>
              <h5 className="text-[17px] font-medium">{skill.name}</h5>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
