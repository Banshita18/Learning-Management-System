import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Courses from "./Courses";
import { useGetPublishCourseQuery } from "../../../features/api/courseApi";

function Course() {
  const { data, isLoading } = useGetPublishCourseQuery();
  console.log("data", data);

  return (
    <div className="bg-gray-950 min-h-screen">
      <div className="max-w-7xl mx-auto p-6">
        <h2 className="font-bold text-3xl text-center mb-10 text-white">
          Our Courses
        </h2>

        {isLoading || !data ? (
          <CourseSkeleton />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 p-6 bg-gray-100 dark:bg-gray-900 rounded-lg">
            {data?.courses?.length > 0 ? (
              data.courses.map((course, index) => (
                <Courses key={index} course={course} />
              ))
            ) : (
              <p className="text-center col-span-full text-gray-500 dark:text-gray-400">
                No courses available
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const CourseSkeleton = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {[...Array(8)].map((_, index) => (
        <div
          key={index}
          className="flex flex-col space-y-3 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md"
        >
          <Skeleton className="h-[150px] w-full rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[80%]" />
            <Skeleton className="h-4 w-[60%]" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Course;
