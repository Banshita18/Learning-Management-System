import Course from "../models/course.model.js";
import Lecture from "../models/lecture.model.js";
import { deleteVideoFromCloudinary } from "../utils/cloudinary.js";

export const createLectureController = async (req, res) => {
  try {
      const { lectureTitle } = req.body;
    const { courseId } = req.params;
    console.log(courseId);
      if (!lectureTitle || !courseId) {
          return res.status(201).json({message:"lecture not found "})
    }
    const lecture = await Lecture.create({ lectureTitle });
    const course = await Course.findById(courseId);
    if (course) {
      course.lectures.push(lecture._id);
      await course.save();
    }
   return res.status(201).json({ course,lecture, message: "lecture found " }); 
  } catch (error) {
    console.error("Error creating lecture ", error.message);
    return res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
}

export const getLectureController = async (req, res) => { 
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId).populate("lectures");
    if (!course) {
      return res.status(201).json({ message: " course not found" });
    }
    const lectures = course.lectures;
    return res.status(201).json({lectures, message:"Lectures"})
  } catch (error) {
    console.error("Error getting lecture ", error.message);
    return res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};

export const editLectureController = async (req, res) => {
try {
    const { lectureTitle, videoInfo, isPreviewFree } = req.body;
    const { courseId, lectureId } = req.params;
  const lecture = await Lecture.findById(lectureId);
  if (!lecture) {
    return res.status(401).json({ message: "Lecture not found" });
  }
  if (lectureTitle) lecture.lectureTitle = lectureTitle;
  if (videoInfo?.videoUrl) lecture.videoUrl = videoInfo.videoUrl;
  if (videoInfo?.publicId) lecture.videoPublicId = videoInfo.publicId;
  if (typeof isPreviewFree === "boolean") {
    lecture.isPreviewFree = isPreviewFree;
  }
  await lecture.save();
  const course = await Course.findById(courseId);
  if (course && !course.lectures.includes(lectureId)) {
    course.lectures.push(lectureId);
    await course.save();
  }
   await lecture.save();
 return res.status(201).json({course, lecture, isPreviewFree, message: "Lecture Updated" });
} catch (error) {
      return res.status(401).json({ message: "Error in edit Lecture" });
}
};
 
export const removeLectureController = async (req, res) => { 
  try {
    const {courseId,lectureId} = req.params;
    const lecture = await Lecture.findByIdAndDelete(lectureId);
    if (!lecture) {
      return res.status(401).json({ message: "Cannot remove lecture" });
    }
    if (lecture.publicId) {
      await deleteVideoFromCloudinary(lecture.publicId);
    }
    await Course.updateOne({ lectures: lectureId },   { $pull: { lectures: lectureId }})
         return res.status(201).json({ message: "lecture removed successfully" });
  } catch (error) {
    console.log(error);
   return res.status(401).json({ message: "Error in removing Lecture" });
  }
};