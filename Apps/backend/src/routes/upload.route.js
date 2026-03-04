import { Router } from "express";
import upload from "../utils/multer.js";
import UploadController from "../controllers/upload.controller.js";
import verifyRequestJwt from "../middleware/auth.middleware.js";
const router = Router();

router.post("/upload/image", upload.single("cover"), UploadController.uploadSingleImage)
router.post("/editor/upload/image", upload.single("image"), UploadController.uploadSingleImageForEditor)
export default router