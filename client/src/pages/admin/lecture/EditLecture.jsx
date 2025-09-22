import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";
import { useEditLectureMutation,useRemoveLectureMutation } from "../../../../features/api/courseApi";

const EditLecture = () => {
  const { courseId, lectureId } = useParams();
  const navigate = useNavigate();

  const [lectureInput, setLectureInput] = useState({
    lectureTitle: "",
  });

  const [isFree, setIsFree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mediaProgress, setMediaProgress] = useState(false);
  const [uploadVideoInfo, setUploadVideoInfo] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [existingVideoInfo, setExistingVideoInfo] = useState(null);

  const [editLecture] = useEditLectureMutation();
  const [removeLecture, { isLoading: isRemoving }] = useRemoveLectureMutation();


  const editLectureHandler = async () => {
    try {
      setLoading(true);

      const payload = {
        courseId,
        lectureId,
        lectureTitle: lectureInput.lectureTitle,
        videoInfo: uploadVideoInfo || existingVideoInfo,
        isPreviewFree: isFree,
      };

      if (!payload.videoInfo) {
        toast.error("Please upload a video before saving.");
        setLoading(false);
        return;
      }

      await editLecture(payload).unwrap();

      toast.success("Lecture updated successfully!");
      navigate(`/admin/courses/${courseId}/lecture`);
    } catch (err) {
      console.error("Failed to edit lecture:", err);
      toast.error("Failed to update lecture.");
    } finally {
      setLoading(false);
    }
  };




  const fileChangeHandler = async (e) => {
    const file = e.target.files[0];

    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      setMediaProgress(true);

      try {
        const res = await axios.post(
          "http://localhost:8080/api/media/upload-video",
          formData,
          {
            onUploadProgress: ({ loaded, total }) => {
              setUploadProgress(Math.round((loaded * 100) / total));
            },
          }
        );

        if (res.data.success) {
          setUploadVideoInfo({
            videoUrl: res.data.url,
            publicId: res.data.data.publicId,
          });
        }
      } catch (error) {
        console.error("Upload error:", error);
        toast.error("Video upload failed.");
      } finally {
        setMediaProgress(false);
      }
    }
  };
const handleRemoveLecture = async () => {
  const confirmDelete = window.confirm("Are you sure?");
  if (!confirmDelete) return;

  try {
    await removeLecture({ courseId, lectureId }).unwrap();
    toast.success("Lecture removed successfully!");
    navigate(`/admin/courses/${courseId}/lecture`);
  } catch (error) {
    console.error("Failed to remove lecture:", error);
    toast.error(error?.data?.message || "Failed to remove lecture.");
  }
};


  useEffect(() => {
    const fetchLecture = async () => {
      try {
        // Replace with actual API call
        const response = {
          lectureTitle: "Introduction to React",
          videoInfo: {
            videoUrl: "https://example.com/existing-video.mp4",
            publicId: "existingVideoId",
          },
          isPreviewFree: true,
        };

        setLectureInput({ lectureTitle: response.lectureTitle });
        setIsFree(response.isPreviewFree);
        setExistingVideoInfo(response.videoInfo);
      } catch (err) {
        toast.error("Failed to load lecture data.");
      }
    };

    fetchLecture();
  }, [courseId, lectureId]);

  const handleChange = (e) => {
    setLectureInput({ ...lectureInput, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex-1 px-4 sm:px-6 md:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
          Edit Lecture
        </h1>
      </div>

      <Card className="w-full rounded-2xl shadow-xl bg-white dark:bg-gray-900 transition-all duration-300 hover:shadow-2xl">
        <CardHeader className="border-b pb-5">
          <CardTitle className="text-2xl font-semibold text-gray-900 dark:text-white">
            Lecture Details
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 pt-6">
          <div>
            <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Lecture Title
            </Label>
            <Input
              name="lectureTitle"
              value={lectureInput.lectureTitle}
              onChange={handleChange}
              placeholder="Enter lecture title"
              className="mt-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <Label>
              Video <span className="text-red-500">*</span>
            </Label>
            <Input
              name="video"
              type="file"
              accept="video/*"
              onChange={fileChangeHandler}
              className="mt-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-green-500"
            />
          </div>

          {mediaProgress && (
            <div className="mt-4">
              <Label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Uploading Video: {uploadProgress}%
              </Label>
              <div className="w-[60%] h-2 bg-gray-300 rounded overflow-hidden">
                <div
                  className="h-full bg-green-500 transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          <div className="mt-6">
            <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Is this video free?
            </Label>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="isFree"
                checked={isFree}
                onChange={() => setIsFree(!isFree)}
                className="sr-only"
              />
              <label
                htmlFor="isFree"
                className={`relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full cursor-pointer ${
                  isFree ? "bg-green-500" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                    isFree ? "translate-x-6" : "translate-x-0"
                  }`}
                ></span>
              </label>
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {isFree ? "Free" : "Paid"}
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-end space-x-4 pt-6">
          <Button
            variant="outline"
            className="text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => navigate(`/admin/courses/${courseId}/lecture`)}
          >
            Cancel
          </Button>
          <Button
            className="bg-green-600 hover:bg-green-700 text-white"
            onClick={editLectureHandler}
            disabled={loading || !lectureInput.lectureTitle}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2 h-4 w-4" /> Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </Button>
          <Button
            variant="destructive"
            className="bg-red-600 hover:bg-red-700 text-white"
            onClick={handleRemoveLecture}
            disabled={isRemoving}
          >
            {isRemoving ? (
              <>
                <Loader2 className="animate-spin mr-2 h-4 w-4" /> Removing...
              </>
            ) : (
              "Remove Lecture"
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default EditLecture;

