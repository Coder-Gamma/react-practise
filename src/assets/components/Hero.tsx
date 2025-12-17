import React from "react";
import { Link } from "react-router-dom";
import Backgroundimg from "/Background.jpg";
import { Search } from "lucide-react";
// import { MoveRight } from "lucide-react";

const Hero = () => {
  return (
    <section
      className="h-screen bg-cover bg-center bg-no-repeat w-full "
      style={{ backgroundImage: `url(${Backgroundimg})` }}
    >
      <div className="h-full w-full flex items-start flex-col justify-center  bg-black/30 ">
        <h1 className="text-white text-7xl font-normal ml-18 mb-10">
          Our freelancers <br /> will take it from here
        </h1>
        <div className="relative">
          <input
            type="text"
            placeholder="search for any service..."
            className="bg-white ml-18 rounded-lg text-xl py-2 px-6 w-180 focus:outline-none focus:ring-2 focus:ring-blue-400 "
          />
          <Search className="absolute right-4 top-1/2 rounded h-8 w-8 -translate-y-1/2 text-white bg-gray-800" />
        </div>
        <div className="text-white flex gap-8 ml-18 mt-8 ">
          <div className="">
            <Link
              to=""
              className="border-gray-200  rounded-lg border-2 bg-transparent px-4 py-2"
            >
              Website Development
            </Link>
          </div>
          <div>
            <Link
              to=""
              className="border-gray-200  rounded-lg border-2 bg-transparent px-4 py-2"
            >
              Architecture & Interior Design
            </Link>
          </div>
          <div>
            <Link
              to=""
              className="border-gray-200  rounded-lg border-2 bg-transparent px-4 py-2"
            >
              UGC Videos
            </Link>
          </div>
          <div>
            <Link
              to=""
              className="border-gray-200  rounded-lg border-2 bg-transparent px-4 py-2"
            >
              Video Editing
            </Link>
          </div>
          <div>
            <Link
              to=""
              className="border-gray-200  rounded-lg border-2 bg-transparent px-4 py-2"
            >
              Vibe Coding
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
