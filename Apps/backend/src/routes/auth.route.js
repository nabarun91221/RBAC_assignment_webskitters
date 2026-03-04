import { Router } from "express";
import AuthController from "../controllers/auth.controller.js"
import registerDto from "../dto/register.dto.js";
import validateDto from "../middleware/dto.validation.middleware.js";
import loginDto from "../dto/login.dto.js";
const route = Router();

route.post("/register", validateDto(registerDto), AuthController.registerUser);
route.post("/login", validateDto(loginDto), AuthController.logIn);
route.post("/logout",AuthController.logout)

export default route;