import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import cloudinary from "../configs/clodinery.config.js";
import { CloudinaryStorage } from "multer-storage-cloudinary";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDir = path.join(__dirname, "..","uploads");

//checking if the "upload folder path exist"
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}
//File Filter
const fileFilter = function (req, file, cb) {
  if (!file.originalname.match(/\.(jpg|jpeg|png|gif|webp|avif|gif|bmp|tiff|tif|ico|heic|heif|jxl)$/)) {
    return cb(new Error('Only image files are allowed!'), false);
  }
  cb(null, true);
};
const storage_cloudinery= new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "blogs",
    allowed_formats: ["jpg", "png", "jpeg", "webp","avif","gif","bmp","tiff","tif","ico","heic","heif","jxl"],
    transformation: [{ width: 800, crop: "limit" }],
  },
});

const upload = multer({
    storage:storage_cloudinery,
    fileFilter
});

export default upload;
