import { Router } from "express"
import userController from "../controllers/user.controller.js";
import verifyRequestJwt from "../middleware/auth.middleware.js";
import scopeValidation from "../middleware/scope.validation.middleware.js";
const router = Router();
router.get("/me", verifyRequestJwt, userController.getUser)
router.get("/users", verifyRequestJwt,scopeValidation("delete:blogs"), userController.getAllUser)
router.put("/users/:id/role", verifyRequestJwt, scopeValidation("delete:blogs"), userController.updateUserRole);
export default router;