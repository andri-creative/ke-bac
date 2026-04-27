import jwt from "jsonwebtoken";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export const authConfig = {
    jwtSecret: process.env.JWT_SECRET || "change-this-secret-in-env",
    loginEmail: process.env.AUTH_EMAIL || "admin@example.com",
    loginPassword: process.env.AUTH_PASSWORD || "admin123",
    tokenExpiry: "1d" as const,
    cookieMaxAge: DAY_IN_MS,
    maxClientTimeSkewMs: 5 * 60 * 1000,
};

export type AuthPayload = {
    email: string;
};

export function signAccessToken(payload: AuthPayload): string {
    return jwt.sign(payload, authConfig.jwtSecret, {
        expiresIn: authConfig.tokenExpiry,
    });
}

export function verifyAccessToken(token: string): AuthPayload {
    return jwt.verify(token, authConfig.jwtSecret) as AuthPayload;
}
