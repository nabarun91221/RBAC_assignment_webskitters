import { Router } from "express";
import OtpController from "../controllers/otp.controller.js";

const router = Router();

router.post("/resend/otp/:email", OtpController.createOptAndSendMail);
router.post("/verify/otp/:email", OtpController.verifyEmailWithOtp);


export default router;