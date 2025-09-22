import RichTextEditor from "@/components/RichTextEditor";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-dropdown-menu";
import { Badge, Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useEditCourseMutation,
  useGetCourseByIdQuery,
  usePublishCourseMutation,
} from "../../../../features/api/courseApi";
import { toast } from "sonner";

const CourseTab = () => {
  const navigate = useNavigate();
  const { courseId } = useParams();

  const [editCourse, { isLoading: isEditLoading, isSuccess, error }] =
    useEditCourseMutation();
  const [publishCourse] = usePublishCourseMutation();

  const {
    data: courseByIdData,
    isLoading: CourseByIdIsLoading,
    refetch,
  } = useGetCourseByIdQuery(courseId, {
    refetchOnMountOrArgChange: true,
  });

  const course = courseByIdData?.course; // ✅ define course properly
  const isPublished = course?.isPublished;

  const [input, setInput] = useState({
    courseTitle: "",
    courseSubtitle: "",
    courseDescription: "",
    coursePrice: "",
    category: "",
    level: "",
    courseThumbnail: "",
  });

  const [previewThumbnail, setPreviewThumbnail] = useState("");

  useEffect(() => {
    if (course) {
      setInput({
        courseTitle: course.courseTitle,
        courseSubtitle: course.courseSubtitle,
        courseDescription: course.courseDescription,
        coursePrice: course.coursePrice,
        category: course.category,
        level: course.level,
        courseThumbnail: "",
      });
    }
  }, [course]);

  const publishStatusHandler = async () => {
    try {
      const response = await publishCourse({
        courseId: course._id, // ✅ no error now
        publishStatus: course.isPublished ? "false" : "true", // toggle
      }).unwrap();
      console.log(response);
      toast.success(response.message || "Course status updated!");

      // Refetch course data after publish/unpublish
      refetch();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update publish status");
    }
  };

  const selectThumbnail = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setInput({ ...input, courseThumbnail: file });
      const fileReader = new FileReader();
      fileReader.onloadend = () => {
        setPreviewThumbnail(fileReader.result);
      };
      fileReader.readAsDataURL(file);
    }
  };

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const setCategory = (value) => {
    setInput({ ...input, category: value });
  };

  const setLevel = (value) => {
    setInput({ ...input, level: value });
  };

  const updateCourseHandler = async () => {
    const formData = new FormData();
    formData.append("courseTitle", input.courseTitle);
    formData.append("courseSubtitle", input.courseSubtitle);
    formData.append("courseDescription", input.courseDescription);
    formData.append("coursePrice", input.coursePrice);
    formData.append("category", input.category);
    formData.append("level", input.level);
    formData.append("courseThumbnail", input.courseThumbnail);

    await editCourse({ formData, courseId });
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Course Updated");
    }
    if (error) {
      toast.error("Cannot update course");
    }
  }, [isSuccess, error]);

  if (CourseByIdIsLoading) {
    return (
      <div className="flex justify-center items-center h-60">
        <Loader2 className="animate-spin w-10 h-10 text-blue-500" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="text-center text-gray-500 mt-10">Course not found.</div>
    );
  }

  return (
    <>
      <Card className="w-full shadow-lg rounded-lg bg-white dark:bg-gray-950 transition-all duration-300 hover:shadow-2xl p-6">
        <CardHeader className="flex justify-between items-center border-b pb-4">
          <div>
            <CardTitle className="text-2xl font-semibold text-gray-800 dark:text-white">
              Basic Course Details
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-400">
              Make changes to your course settings
            </CardDescription>
          </div>

          <Badge
            className={`px-3 py-1 rounded-full ${
              isPublished
                ? "bg-green-500 text-white"
                : "bg-yellow-500 text-black"
            }`}
          >
            {isPublished ? "Published" : "Unpublished"}
          </Badge>
        </CardHeader>

        <CardContent className="space-y-6 mt-5 min-h-[250px] overflow-hidden">
          {/* Course Title */}
          <div>
            <Label className="text-gray-700 dark:text-gray-300">
              Course Title
            </Label>
            <Input
              type="text"
              name="courseTitle"
              value={input.courseTitle}
              onChange={changeEventHandler}
              placeholder="Enter course title"
              className="mt-2"
            />
          </div>

          {/* Course Subtitle */}
          <div>
            <Label className="text-gray-700 dark:text-gray-300">
              Course Subtitle
            </Label>
            <Input
              type="text"
              value={input.courseSubtitle}
              onChange={changeEventHandler}
              name="courseSubtitle"
              placeholder="Enter course subtitle"
              className="mt-2"
            />
          </div>

          {/* Course Price */}
          <div>
            <Label className="text-gray-700 dark:text-gray-300">
              Course Price
            </Label>
            <Input
              type="number"
              value={input.coursePrice}
              onChange={changeEventHandler}
              name="coursePrice"
              placeholder="Enter course price"
              className="mt-2"
            />
          </div>

          {/* Course Description */}
          <div>
            <Label className="text-gray-700 dark:text-gray-300">
              Course Description
            </Label>
            <div className="w-full h-[200px] overflow-hidden">
              <RichTextEditor
                value={input.courseDescription}
                onChange={(value) =>
                  setInput({ ...input, courseDescription: value })
                }
              />
            </div>
          </div>

          {/* Category and Level */}
          <div className="flex flex-wrap gap-6">
            <div className="flex-1">
              <Label className="text-gray-700 dark:text-gray-300">
                Category
              </Label>
              <Select onValueChange={setCategory} value={input.category}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a Technology" />
                </SelectTrigger>
                <SelectContent className="max-h-[200px] overflow-y-auto">
                  <SelectGroup>
                    <SelectLabel>Technologies</SelectLabel>
                    {/* Select Items */}
                    <SelectItem value="ml">Machine Learning</SelectItem>
                    <SelectItem value="data-science">Data Science</SelectItem>
                    <SelectItem value="web-dev">Web Development</SelectItem>
                    <SelectItem value="node-js">Node.js</SelectItem>
                    <SelectItem value="next-js">Next.js</SelectItem>
                    <SelectItem value="react">React.js</SelectItem>
                    <SelectItem value="express">Express.js</SelectItem>
                    <SelectItem value="mongo-db">MongoDB</SelectItem>
                    <SelectItem value="docker">Docker</SelectItem>
                    <SelectItem value="kubernetes">Kubernetes</SelectItem>
                    <SelectItem value="python">Python</SelectItem>
                    <SelectItem value="java">Java</SelectItem>
                    <SelectItem value="typescript">TypeScript</SelectItem>
                    <SelectItem value="golang">Golang</SelectItem>
                    <SelectItem value="flutter">Flutter</SelectItem>
                    <SelectItem value="swift">Swift</SelectItem>
                    <SelectItem value="firebase">Firebase</SelectItem>
                    <SelectItem value="aws">AWS</SelectItem>
                    <SelectItem value="azure">Azure</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1">
              <Label className="text-gray-700 dark:text-gray-300">
                Course Level
              </Label>
              <Select onValueChange={setLevel} value={input.level}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Course Level" />
                </SelectTrigger>
                <SelectContent className="max-h-[200px] overflow-y-auto">
                  <SelectGroup>
                    <SelectLabel>Level</SelectLabel>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Thumbnail */}
          <div className="space-y-2">
            <Label className="text-gray-700 dark:text-gray-300">
              Course Thumbnail
            </Label>
            <Input
              type="file"
              name="courseThumbnail"
              accept="images/*"
              className="w-fit"
              onChange={selectThumbnail}
            />
            {previewThumbnail && (
              <img
                src={previewThumbnail}
                alt="Course Thumbnail Preview"
                className="mt-4 w-40 h-40 object-cover rounded-lg shadow"
              />
            )}
          </div>

          {/* Save / Cancel */}
          <div className="flex gap-2 mt-4">
            <Button
              className="bg-gray-500 hover:bg-gray-600 text-white"
              onClick={() => navigate("/admin/courses")}
            >
              Cancel
            </Button>
            <Button
              className="bg-green-500 hover:bg-green-600 text-white"
              onClick={updateCourseHandler}
              disabled={isEditLoading}
            >
              {isEditLoading ? "Saving..." : "Save"}
            </Button>
          </div>
        </CardContent>

        {/* Publish/Unpublish */}
        <CardFooter className="flex justify-between items-center mt-5">
          <Button
            onClick={publishStatusHandler}
            className={`transition-all duration-300 ${
              isPublished
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-green-500 text-white hover:bg-green-600"
            }`}
          >
            {isPublished ? "Unpublish Course" : "Publish Course"}
          </Button>
        </CardFooter>
      </Card>
    </>
  );
};

export default CourseTab;
