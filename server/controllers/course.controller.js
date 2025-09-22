import Course from "../models/course.model.js";
import { deleteMediaFromCloudinary, uploadMedia } from "../utils/cloudinary.js";

export const createCourseController = async (req, res) => {
  try {
    const { courseTitle, category } = req.body;
    const userId = req.id;
    if (!courseTitle || !category) {
      return res
        .status(401)
        .json({ message: "Course title and category are required" });
    }
    const course = await Course.create({
      courseTitle,
      category,
      creator: userId,
    });
    return res
      .status(201)
      .json({ course, message: "Course created Successfully " });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(400).json({ message: error.message });
  }
};

export const getCourseController = async (req, res) => {
  try {
    const userId = req.id;
    const courses = await Course.find({ creator: userId });
    if (!courses) {
      return res
        .status(201)
        .json({ courses: [], message: "Courses not found" });
    }
    return res.status(201).json({ courses, message: "Courses found" });
  } catch (error) {
    console.error("Cannot get Course:", error.message);
    return res.status(400).json({ message: error.message });
  }
};

export const editCourseController = async (req, res) => {
  try {
    const {
      courseTitle,
      courseSubtitle,
      courseDescription,
      coursePrice,
      category,
      level,
    } = req.body;

    let courseThumbnail = req.file;
  //  console.log("course Thumbnail", courseThumbnail);
    const courseId = req.params.courseId;

    const course = await Course.findById(courseId);
   // console.log("Course:", course);

    if (!course) {
      return res
        .status(404)
        .json({ course: null, message: "Course not found" });
    }
    if (courseThumbnail && course.courseThumbnail) {
      const publicId = course.courseThumbnail.split("/").pop().split(".")[0];
      await deleteMediaFromCloudinary(publicId);
    }

    let uploadedThumbnail = course.courseThumbnail;
    //console.log("course uploaded  thumbnail", uploadedThumbnail)

    if (courseThumbnail) {
      const uploaded = await uploadMedia(courseThumbnail.path);
      console.log("uploaded", uploaded);
      uploadedThumbnail = uploaded.secure_url;
    }

    const updateData = {
      courseTitle,
      courseSubtitle,
      courseDescription,
      coursePrice,
      category,
      level,
      courseThumbnail: uploadedThumbnail,
    };

    const updatedCourse = await Course.findByIdAndUpdate(courseId, updateData, {
      new: true,
    });

    return res
      .status(200)
      .json({ course: updatedCourse, message: "Course updated successfully" });
  } catch (error) {
    console.error("Error editing course:", error.message);
    return res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};

export const getCourseByIdController = async (req, res) => { 
  try {
    const courseId = req.params.courseId;
    const course = await Course.findById(courseId);
    return res.status(201).json({ message: "course found", course });
  } catch (error) {
     console.error("Cannot get Course:", error.message);
     return res.status(401).json({ message: error.message });
  }
};

export const togglePublishCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { publish } = req.query;

    if (publish !== "true" && publish !== "false") {
      return res
        .status(400)
        .json({ message: "Invalid publish value. Use true or false." });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found." });
    }
    course.isPublished = publish === "true";
    await course.save();

    const statusMessage = course.isPublished ? "Published" : "Not published";
    return res.status(200).json({ message: `Course is ${statusMessage}` });
  } catch (error) {
    console.error("Error toggling course publish status:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

export const getPublishedCourse = async (req, res) => { 
  try {
const courses = await Course.find({ isPublished: true }).populate({
  path: "creator",
  select: "name photoURL",
});
     if (courses.length === 0) {
       return res.status(404).json({ message: "No published courses found." });
     }
    return res.status(201).json({ message: "Published courses fetched successfully", courses });
  } catch (error) {
        console.error("Error in getting published course", error);
        return res.status(500).json({ message: "Internal server error." });
  }
};

