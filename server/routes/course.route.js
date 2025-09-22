import express from "express";
import * as courseController from "../controllers/course.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import upload from "../utils/multer.js";
import * as lectureController from "../controllers/lecture.controller.js";


const router = express.Router();

router.post("/create", isAuthenticated, courseController.createCourseController);
router.get("/get", isAuthenticated, courseController.getCourseController);
router.put("/:courseId", upload.single("courseThumbnail"), isAuthenticated, courseController.editCourseController);
router.patch("/:courseId", isAuthenticated, courseController.togglePublishCourse);
router.get("/publish-course", isAuthenticated, courseController.getPublishedCourse);
router.get("/:courseId", isAuthenticated, courseController.getCourseByIdController);

router.post("/lecture/:courseId", isAuthenticated, lectureController.createLectureController);
router.get("/lecture/:courseId", isAuthenticated, lectureController.getLectureController);
router.put("/lecture/:courseId/:lectureId", isAuthenticated, lectureController.editLectureController);
router.delete("/lecture/:courseId/:lectureId", isAuthenticated, lectureController.removeLectureController);

export default router;