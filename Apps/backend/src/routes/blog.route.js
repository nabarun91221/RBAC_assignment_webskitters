import { Router } from "express";
import verifyRequestJwt from "../middleware/auth.middleware.js";
import scopeValidation from "../middleware/scope.validation.middleware.js";
import BlogController from "../controllers/blog.controller.js";
import validateDto from "../middleware/dto.validation.middleware.js";
import blogDto from "../dto/blog.dto.js";
import blogUpdateDto from "../dto/blogUpdate.dto.js";
const router = Router();

router.get("/blogs", verifyRequestJwt, scopeValidation("read:blogs"), BlogController.readBlogs);
router.get("/blogs/:id", verifyRequestJwt, scopeValidation("read:blogs"), BlogController.readBlogById);
router.get("/user/blogs", verifyRequestJwt, scopeValidation("read:blogs"), BlogController.readBlogsPerUser);

router.post("/blogs", verifyRequestJwt, scopeValidation("write:blogs"),validateDto(blogDto) , BlogController.createBlog);
router.put("/blogs/:id", verifyRequestJwt, scopeValidation("write:blogs"), validateDto(blogUpdateDto), BlogController.updateBlog);
router.delete("/blogs/:id", verifyRequestJwt, scopeValidation("delete:blogs"), BlogController.deleteBlog);
export default router;