import { Router } from "express";
import { registerController,loginController } from "../controllers/auth.controller.js";
import { registerValidate } from "../validation/auth.validate.js";

export const authRouter = Router();

authRouter.post("/register",registerValidate,registerController);
authRouter.post("/login",loginController);