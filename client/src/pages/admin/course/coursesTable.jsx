import { Button } from "@/components/ui/button";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge"; 
import {  useGetCourseQuery } from "../../../../features/api/courseApi";

const courses = [
  {
    title: "React Fundamentals",
    status: "Published",
    price: "$250.00",
  },
  {
    title: "Node.js Masterclass",
    status: "Draft",
    price: "$150.00",
  },
  {
    title: "Machine Learning Basics",
    status: "Published",
    price: "$350.00",
  },
  {
    title: "Next.js for Beginners",
    status: "Published",
    price: "$450.00",
  },
  {
    title: "MongoDB Essentials",
    status: "Draft",
    price: "$550.00",
  },
  {
    title: "Full-Stack Development",
    status: "Unpublished",
    price: "$200.00",
  },
  {
    title: "Docker and Kubernetes",
    status: "Published",
    price: "$300.00",
  },
];

const getBadgeColor = (status) => {
  if (status) {
     return "bg-green-500 text-white";
  }
   return "bg-red-500 text-white";
  switch (status) {
    case "Published":
      return "bg-green-500 text-white";
    case "Draft":
      return "bg-yellow-500 text-black";
    case "Unpublished":
      return "bg-red-500 text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

const CoursesTable = () => {
  const navigate = useNavigate();


  const { data, error, isLoading, refetch } = useGetCourseQuery();
  console.log("Data", data);
  
      useEffect(() => {
        refetch();
      }, [refetch]);

  return (
    <div className="p-5">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Courses
        </h1>
        <Button
          onClick={() => navigate("create-course")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition-all"
        >
          Create New Course
        </Button>
      </div>
      <div
        className="bg-white border-2 border-gray-300 dark:bg-gray-950 rounded-lg shadow-lg p-6 
                transition-all duration-300 hover:border-blue-500 dark:hover:border-green-300"
      >
        <Table>
          <TableCaption>A list of your courses.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[300px]">Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Price</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {data?.courses?.map((course) => (
              <TableRow key={course._id}>
                <TableCell className="font-medium">
                  {course.courseTitle}
                </TableCell>
                <TableCell>
                  <Badge
                    className={`px-3 py-1 rounded-full ${getBadgeColor(
                      course.isPublished
                    )}`}
                  >
                    {course.isPublished ? "Published" : "Unpublished"}
                  </Badge>
                </TableCell>
                <TableCell>{course.coursePrice}</TableCell>
                <TableCell className="text-right">
                  <Button
                    onClick={() => navigate(`${course._id}`)}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition-all"
                  >
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>

          <TableFooter>
            <TableRow>
              <TableCell colSpan={2}>Total Courses</TableCell>
              <TableCell className="text-right">
                {data?.courses?.length}
              </TableCell>
              <TableCell className="text-right">
                <Button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-all">
                  Delete All
                </Button>
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </div>
  );
};

export default CoursesTable;
