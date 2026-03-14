import { Request, Response, NextFunction } from "express";

const USERNAME = process.env.API_USER || "admin";
const PASSWORD = process.env.API_PASS || "password";

export const basicAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Basic ")) {
    return res.status(401).json({ message: "Authorization header missing" });
  }

  const base64Credentials = authHeader.split(" ")[1];
  const credentials = Buffer.from(base64Credentials, "base64").toString(
    "utf-8",
  );

  const [username, password] = credentials.split(":");

  if (username !== USERNAME || password !== PASSWORD) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  next();
};
