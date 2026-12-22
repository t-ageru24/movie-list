import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";

const authMiddleware = async (req, res, next) => {
    const authorization = req.get("authorization");
    const bearerToken = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
    const cookieToken = req.headers.cookie
        ?.split(";")
        .map((cookie) => cookie.trim())
        .find((cookie) => cookie.startsWith("jwt="))
        ?.slice(4);
    const token = bearerToken ?? cookieToken;

    if (!token) {
        return res.status(401).json({ error: "Authentication required" });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        if (typeof payload !== "object" || payload === null || typeof payload.id !== "string") {
            return res.status(401).json({ error: "Invalid or expired token" });
        }

        const user = await prisma.user.findUnique({
            where: { id: payload.id },
            select: { id: true },
        });

        if (!user) {
            return res.status(401).json({ error: "Invalid or expired token" });
        }

        req.userId = user.id;
        return next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({ error: "Invalid or expired token" });
        }
        return next(error);
    }
};

export default authMiddleware;