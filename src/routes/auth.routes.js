import { Router } from "express";
import { login, register, logoutUser, verifyEmail, refreshAccessToken, forgotPasswordRequest, resetForgotPassword, getCurrentUser, changedCurrentPassword, resendEmailVerification } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validator.middleware.js";
import {
    userChangeCurrentPasswordValidator,
    userForgotPasswordValidator,
  userLoginValidator,
  userRegisterValidator,
  userResetForgotPasswordValidator
} from "../validators/index.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";



// unsecured route
const router = Router();
router.route("/register").post(userRegisterValidator(), validate, register);
router.route("/login").post(userLoginValidator(), validate, login);
router.get("/verify-email", verifyEmail);

router.route("/refresh-token").post(refreshAccessToken);
router.route("/forgot-password").get(userForgotPasswordValidator(), validate, forgotPasswordRequest);
router.route("/reset-password").post(userResetForgotPasswordValidator(), validate, resetForgotPassword);



// secure routes
router.route("/logout").post(verifyJWT, logoutUser);
router.route("/current-user").post(verifyJWT, getCurrentUser);
router.route("/change-password").post(verifyJWT, userChangeCurrentPasswordValidator(), validate, changedCurrentPassword);
router.route("/resend-email-verification").post(verifyJWT, resendEmailVerification);



export default router;
