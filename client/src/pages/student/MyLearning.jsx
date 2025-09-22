import { Skeleton } from '@/components/ui/skeleton';
import React from 'react'
import Courses from './Courses';

function MyLearning() {
  const myLearnignCourses = [1];
  const isLoading = false;
  return (
    <div className="max-w-7xl mx-auto my-24 px-6 md:px-12 lg:px-16">
      <h1 className="font-bold text-3xl text-gray-900 dark:text-gray-100 mb-8">
        My Learning
      </h1>

      <div className="">
        {isLoading ? (
          <Skeleton />
        ) : myLearnignCourses.length === 0 ? (
          <p className="text-center text-lg text-gray-600 dark:text-gray-400">
            You are not enrolled in any courses
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-black dark:to-gray-900 p-3 rounded-lg shadow-lg">
            {[1, 2, 3, 4].map((_, index) => (
              <Courses key={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyLearning
