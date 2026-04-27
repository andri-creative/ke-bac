import { Request, Response } from "express";
import { authConfig } from "../config/auth";
import { loginService, logoutService, meService } from "../services/authService";

export async function loginController(req: Request, res: Response): Promise<void> {
    const result = await loginService(req.body ?? {});

    if (!result.ok) {
        res.status(result.statusCode).json({
            message: result.message,
        });
        return;
    }

    res.cookie("token", result.token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: authConfig.cookieMaxAge,
    });

    res.json({
        message: "Login success.",
        token: result.token,
        expiresIn: result.expiresIn,
    });
}

export function logoutController(_req: Request, res: Response): void {
    res.clearCookie("token");
    res.json(logoutService());
}

export async function meController(req: Request, res: Response): Promise<void> {
    const result = await meService(req.user);
    res.json(result);
}
