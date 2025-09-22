import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BadgeInfo, Lock, PlayCircle } from "lucide-react";
import React from "react";
import ReactPlayer from "react-player";
import { useNavigate, useParams } from "react-router-dom";

const CourseDetail = () => {
  const navigate = useNavigate();
  const params = useParams();
  const courseId = params.courseId;

  const course = {
    courseTitle: "Mastering Web Development",
    description: `<p>This course covers everything about front-end and back-end development with modern technologies.</p>`,
    creator: {
      name: "John Doe",
    },
    createdAt: "2025-04-10T12:00:00.000Z",
    enrolledStudents: [1, 2, 3, 4, 5],
    lectures: [
      {
        lectureTitle: "Introduction to Web Development",
        videoUrl: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
      },
      {
        lectureTitle: "HTML & CSS Basics",
        videoUrl: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
      },
      {
        lectureTitle: "JavaScript Essentials",
        videoUrl: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
      },
      {
        lectureTitle: "Backend with Node.js",
        videoUrl: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
      },
    ],
  };

  const purchased = false;

  const handleContinueCourse = () => {
    if (purchased) {
      navigate(`/course-progress/${courseId}`);
    }
  };

  const handleBuyCourse = () => {
    alert(`Buying course with ID: ${courseId}`);
  };

  return (
    <div className="mt-24 space-y-10 ">
      <div className="bg-[#2D2F5E] text-white px-6 py-8 rounded-md w-full max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 pl-2 md:pl-4">
          <h1 className="font-bold text-2xl md:text-3xl">
            {course.courseTitle}
          </h1>
          <p className="text-base md:text-lg">
            Created by{" "}
            <span className="text-[#C0C4FC] font-semibold">
              {course.creator.name}
            </span>
          </p>
          <div className="flex items-center gap-2 text-sm">
            <BadgeInfo size={16} />
            <span>Last updated {course.createdAt.split("T")[0]}</span>
          </div>
          <p className="text-sm text-gray-300">Additional info here...</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row gap-10">
        <div className="w-full lg:w-2/3 space-y-8">
          <div className="space-y-3">
            <h2 className="font-bold text-2xl">Course Description</h2>
            <div
              className="text-gray-300 text-base leading-relaxed"
              dangerouslySetInnerHTML={{ __html: course.description }}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-bold">
                Course Content
              </CardTitle>
              <CardDescription className="text-sm">
                {course.lectures.length} lectures
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {course.lectures.map((lecture, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 text-sm text-gray-400"
                >
                  {purchased ? (
                    <PlayCircle size={18} className="text-green-500" />
                  ) : (
                    <Lock size={18} className="text-gray-400" />
                  )}
                  <p>{lecture.lectureTitle}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="w-full lg:w-1/3">
          <Card className="border-gray-200 shadow-md">
            <CardContent className="p-4 space-y-4">
              <div className="w-full aspect-video rounded overflow-hidden">
                <ReactPlayer
                  width="100%"
                  height="100%"
                  url={course.lectures[0].videoUrl}
                  controls={true}
                />
              </div>
              <h2 className="text-base font-semibold text-white truncate">
                {course.lectures[0].lectureTitle}
              </h2>

              <hr className="border-gray-300" />
              <div className="space-y-1">
                <h2 className="text-2xl font-extrabold ">
                  ₹499
                  <span className="text-sm font-medium line-through text-gray-300 ml-2">
                    ₹1999
                  </span>
                </h2>
                <p className="text-sm font-semibold text-green-600">
                  Save 75% • Limited Time Offer
                </p>
              </div>
            </CardContent>

            <CardFooter className="flex justify-center p-4">
              {purchased ? (
                <Button
                  onClick={handleContinueCourse}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  Continue Learning
                </Button>
              ) : (
                <Button
                  onClick={handleBuyCourse}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  Buy Now
                </Button>
              )}
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
