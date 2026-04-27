import { authConfig, signAccessToken } from "../config/auth";
import { db } from "../config/db";
import { users } from "../db/schema/users";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

type LoginInput = {
    email?: string;
    password?: string;
};

export type LoginResult =
    | {
        ok: true;
        token: string;
        expiresIn: string;
    }
    | {
        ok: false;
        statusCode: number;
        message: string;
    };

export async function loginService(input: LoginInput): Promise<LoginResult> {
    const { email, password } = input;

    if (!email || !password) {
        return {
            ok: false,
            statusCode: 400,
            message: "Email and password are required.",
        };
    }

    const user = await db.query.users.findFirst({
        where: eq(users.email, email),
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return {
            ok: false,
            statusCode: 401,
            message: "Invalid email or password.",
        };
    }

    const token = signAccessToken({ email: user.email });

    return {
        ok: true,
        token,
        expiresIn: authConfig.tokenExpiry,
    };
}

export function logoutService(): { message: string } {
    return {
        message: "Logout success.",
    };
}

export async function meService(userPayload: { email: string } | undefined): Promise<{ message: string; user: any | undefined }> {
    if (!userPayload) {
        return {
            message: "Token invalid.",
            user: undefined,
        };
    }

    const user = await db.query.users.findFirst({
        where: eq(users.email, userPayload.email),
    });

    if (!user) {
        return {
            message: "User not found.",
            user: undefined,
        };
    }

    // Don't return the password
    const { password, ...userWithoutPassword } = user;

    return {
        message: "Token valid.",
        user: userWithoutPassword,
    };
}
