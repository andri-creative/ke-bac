import { Router } from "express";
import { authMiddleware, clientTimeMiddleware } from "../middleware/authMiddleware";
import { loginController, logoutController, meController } from "../controllers/authController";

const authRouter = Router();

authRouter.post("/login", clientTimeMiddleware, loginController);
authRouter.post("/logout", clientTimeMiddleware, logoutController);
authRouter.get("/me", authMiddleware, meController);

export default authRouter;
