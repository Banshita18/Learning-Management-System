import { Button } from "@/components/ui/button";
import { Label } from "@radix-ui/react-dropdown-menu";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import {
  useCreateLectureMutation,
  useGetLectureQuery,
} from "../../../../features/api/courseApi";
import { useNavigate, useParams } from "react-router-dom";
import LectureTab from "./LectureTab";

function Lecture() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [lectureTitle, setLectureTitle] = useState("");

  const [createLecture, { isLoading }] = useCreateLectureMutation();
  const {
    data: lectureData,
    isLoading: getLectureIsLoading,
    refetch: refetchLectures,
  } = useGetLectureQuery(courseId, {
    refetchOnMountOrArgChange: true,
  });

  const createLectureHandler = async () => {
    if (!lectureTitle.trim()) return;

    const result = await createLecture({ courseId, lectureTitle });

    if (result?.data || result?.success) {
      await refetchLectures(); // Refetch updated list
      setLectureTitle(""); // Optional: clear input
    } else {
      console.error("Error creating lecture:", result?.error);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-center p-6">
        <div className="bg-gray-900 rounded-3xl shadow-2xl p-10 w-full max-w-3xl transition-all duration-300 hover:scale-[1.02] border border-gray-800">
          <div className="mb-10 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-500">
              Create a New Lecture
            </h1>
            <p className="text-gray-400 mt-3 text-sm md:text-base">
              Fill in the lecture details below to get started.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <Label className="block text-lg font-semibold text-gray-300 mb-2">
                Lecture Title
              </Label>
              <Input
                value={lectureTitle}
                onChange={(e) => setLectureTitle(e.target.value)}
                type="text"
                name="lectureTitle"
                placeholder="e.g. Introduction to React Hooks"
                className="w-full p-4 rounded-xl border border-gray-700 bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all"
              />
            </div>

            <div className="flex justify-end items-center mt-10 gap-4">
              <Button
                onClick={() => navigate(`/admin/courses/${courseId}`)}
                className="bg-gray-700 text-white px-6 py-3 rounded-xl shadow-md transition-all hover:bg-gray-600"
              >
                Back
              </Button>

              <Button
                disabled={isLoading}
                onClick={createLectureHandler}
                className="bg-gradient-to-r from-purple-800 to-indigo-600 text-white px-6 py-3 rounded-xl shadow-lg hover:from-purple-600 hover:to-indigo-500 transition-all disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Please wait...
                  </>
                ) : (
                  "Create"
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {getLectureIsLoading ? (
        <p className="text-center text-gray-400">Loading...</p>
      ) : lectureData?.lectures?.length === 0 ? (
        <p className="text-center text-gray-400">No Lectures Available</p>
      ) : (
        lectureData?.lectures?.map((lecture, index) => (
          <LectureTab
            key={lecture._id}
            lecture={lecture}
            index={index}
            courseId={courseId}
          />
        ))
      )}
    </div>
  );
}

export default Lecture;
