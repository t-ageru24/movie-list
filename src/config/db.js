import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"] : ["error"],
});

const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log("Database connected via Prisma");
    } catch (error) {
        console.error(`Database connection error, ${error.message }`);
        process.exit(1);
    }
};
const disconnectDB = async () => {
    try {
        await prisma.$disconnect(); 
        console.log("Database disconnected");
    } catch (error) {
        console.error(`Database disconnection error, ${error.message })`);
        process.exit(1);
    }
};
export {prisma, connectDB, disconnectDB };
