import { Edit } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { MdDeleteForever } from "react-icons/md";
import { toast } from "sonner";
import { useRemoveLectureMutation } from "../../../../features/api/courseApi";

const LectureTab = ({ lecture, index, courseId }) => {
  const navigate = useNavigate();

  const [removeLecture, { isLoading }] = useRemoveLectureMutation();

  const goToUpdateLecture = () => {
    navigate(`/admin/courses/${courseId}/lecture/${lecture._id}`);
  };

  const handleRemoveLecture = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this lecture?"
    );
    if (!confirmDelete) return;

    try {
      await removeLecture({
        courseId,
        lectureId: lecture._id,
      }).unwrap();

      toast.success("Lecture removed successfully!");
    } catch (err) {
      console.error("Failed to remove lecture:", err);
      toast.error(err?.data?.message || "Failed to remove lecture");
    }
  };

  return (
    <div className="flex items-center mx-50 max-w-3xl justify-between bg-gradient-to-r from-[#141313] to-[#1f1f1f] border border-gray-700 rounded-xl p-2 mb-4 shadow-md hover:shadow-lg transition-all duration-300">
      <div className="flex items-center gap-4">
        <div className="bg-purple-700 text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold">
          {index + 1}
        </div>
        <h2 className="text-lg font-semibold text-white">
          {lecture.lectureTitle}
        </h2>
      </div>

      <div className="flex items-center space-x-3">
        <MdDeleteForever
          className="text-red-500 cursor-pointer hover:text-red-700 transition duration-200"
          size={22}
          onClick={handleRemoveLecture}
        />
        <Edit
          className="cursor-pointer text-gray-400 hover:text-purple-500 transition duration-200"
          size={22}
          onClick={goToUpdateLecture}
        />
      </div>
    </div>
  );
};

export default LectureTab;
