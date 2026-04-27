import { NextFunction, Request, Response } from "express";
import { authConfig, verifyAccessToken } from "../config/auth";

function parseClientTime(value: string): number | null {
    const numericValue = Number(value);
    if (Number.isFinite(numericValue)) {
        return numericValue > 1e12 ? numericValue : numericValue * 1000;
    }

    const parsedDate = Date.parse(value);
    if (Number.isNaN(parsedDate)) {
        return null;
    }

    return parsedDate;
}

function validateClientTime(req: Request): { ok: true } | { ok: false; message: string } {
    const rawClientTime = req.header("x-client-time");

    if (!rawClientTime) {
        return {
            ok: false,
            message: "Bad request. Header x-client-time is required.",
        };
    }

    const clientTimestamp = parseClientTime(rawClientTime);
    if (!clientTimestamp) {
        return {
            ok: false,
            message: "Bad request. Header x-client-time is invalid.",
        };
    }

    const now = Date.now();
    const drift = Math.abs(now - clientTimestamp);

    if (drift > authConfig.maxClientTimeSkewMs) {
        return {
            ok: false,
            message: "Unauthorized. Client time is out of allowed range.",
        };
    }

    return { ok: true };
}

function getTokenFromRequest(req: Request): string | null {
    const authHeader = req.headers.authorization;
    const headerToken = authHeader?.startsWith("Bearer ")
        ? authHeader.slice(7)
        : null;

    if (headerToken) {
        return headerToken;
    }

    if (req.cookies?.token) {
        return req.cookies.token;
    }

    return null;
}

export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
    const timeCheck = validateClientTime(req);
    if (!timeCheck.ok) {
        res.status(401).json({
            message: timeCheck.message,
        });
        return;
    }

    const token = getTokenFromRequest(req);

    if (!token) {
        res.status(401).json({
            message: "Unauthorized. Token is required.",
        });
        return;
    }

    try {
        const payload = verifyAccessToken(token);
        req.user = payload;
        next();
    } catch (_error) {
        res.status(401).json({
            message: "Unauthorized. Invalid or expired token.",
        });
    }
}

export function clientTimeMiddleware(req: Request, res: Response, next: NextFunction): void {
    const timeCheck = validateClientTime(req);
    if (!timeCheck.ok) {
        res.status(401).json({
            message: timeCheck.message,
        });
        return;
    }

    next();
}
