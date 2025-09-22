import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import React from "react";
import { useNavigate } from "react-router-dom";

function Courses({ course }) {
  console.log("course", course);
  const navigate = useNavigate();

  return (
    <Card className="w-full h-[450px] rounded-xl dark:bg-gray-800 bg-white shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
      <div className="relative w-full h-[200px]">
        <img
          src={course?.courseThumbnail}
          alt="courseimg"
          className="w-full h-full object-cover rounded-t-xl"
        />
      </div>

      <CardContent className="p-6 space-y-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white hover:text-blue-500 transition-all cursor-pointer">
          {course?.courseTitle}
        </h2>

        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12 rounded-full border-2 border-blue-500 overflow-hidden">
            <AvatarImage
              src={course?.creator?.photoURL}
              alt="Instructor"
              className="w-full h-full object-cover rounded-full"
            />
          </Avatar>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Instructor:
            </p>
            <h4 className="text-md font-semibold text-gray-900 dark:text-white">
              {course?.creator?.name}
            </h4>
          </div>
        </div>

        <div className="flex justify-between items-center mt-4">
          <span className="text-2xl font-bold text-green-500">
            ₹{course?.coursePrice}
          </span>
          <Button
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md shadow-md transition-all"
            onClick={() => navigate(`/course-detail/${course?._id}`)}
          >
            Enroll Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default Courses;
