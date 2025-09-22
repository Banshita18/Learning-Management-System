import { Button } from "@/components/ui/button";
import React from "react";

function HeroSection() {
  return (
    <div className=" mt-4 relative bg-gradient-to-r from-blue-500 to-indigo-700 dark:from-gray-800 dark:to-gray-900 py-20 px-6 text-center">
      {/* Content Container */}
      <div className="max-w-4xl mx-auto">
        <h1 className="text-white text-5xl font-extrabold mb-6 leading-tight">
          Find the Best Courses
        </h1>
        <p className="text-gray-200 dark:text-gray-400 text-lg max-w-2xl mx-auto mb-8">
          Discover expert-led courses and enhance your skills with hands-on
          learning.
        </p>

        {/* Search Form */}
        <div className="flex justify-center items-center gap-4 max-w-xl mx-auto bg-white dark:bg-gray-800 rounded-full shadow-lg p-1">
          <input
            type="text"
            placeholder="Search for courses..."
            className="flex-grow border-none focus:ring-0 px-6 py-3 text-gray-700 dark:text-gray-100 bg-transparent placeholder-gray-500 dark:placeholder-gray-400 rounded-full outline-none"
          />
          <Button className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-700 dark:to-blue-900 text-white px-6 py-3 rounded-full hover:opacity-90 transition-all duration-300">
            Search
          </Button>
        </div>

        {/* CTA Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <Button className="bg-gradient-to-r from-green-500 to-green-700 text-white px-8 py-3 rounded-full shadow-lg hover:from-green-600 hover:to-green-800 transition-all duration-300">
            Explore
          </Button>
          <Button className="bg-white text-blue-600 px-8 py-3 rounded-full shadow-lg hover:bg-gray-100 transition-all duration-300">
            Learn More
          </Button>
        </div>
      </div>

      {/* Decorative Circle Elements */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-blue-400 rounded-full opacity-40 blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-indigo-500 rounded-full opacity-30 blur-3xl"></div>
    </div>
  );
}

export default HeroSection;
