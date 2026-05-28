import { PrismaClient } from "@/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import path from "path";

// Convert Windows backslashes to forward slashes for libsql URL
const dbPath = path
  .join(process.cwd(), "prisma", "dev.db")
  .replace(/\\/g, "/");

const dbUrl = dbPath.startsWith("/")
  ? `file://${dbPath}`
  : `file:///${dbPath}`;

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter: new PrismaLibSql({ url: dbUrl }),
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;
