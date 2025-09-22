import express from "express";
import upload from "../utils/multer.js";
import { uploadMedia } from "../utils/cloudinary.js";


const router = express.Router();

router.post("/upload-video", upload.single("file"), async (req, res) => {
    try {
        const result = await uploadMedia(req.file.path);
       // console.log(result);
        return res.status(201).json({ data:result, message: "uploaded video" });
    } catch (error) {
        console.log(error);
     return res.status(201).json({ message: "error in uploaded video" });
    }
});


export default router;