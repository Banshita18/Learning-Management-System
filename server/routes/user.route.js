import express from "express";
import * as userController from "../controllers/user.controller.js"
import isAuthenticated from "../middlewares/isAuthenticated.js";
import upload from "../utils/multer.js"

const router = express.Router();

router.post("/signup", userController.createUserController);
router.post("/login", userController.loginController);
router.get("/logout", userController.logoutController);
router.get("/profile", isAuthenticated, userController.getUserProfile);
router.put("/update", upload.single("profilePhoto"), isAuthenticated, userController.updateProfile);

export default router;