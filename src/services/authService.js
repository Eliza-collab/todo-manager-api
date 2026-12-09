import bcrypt from "bcryptjs";
import { prisma } from "../config/db.js";

const httpError = (status, message) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

export const registerUser = async ({ name, email, password }) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw httpError(409, "User already exists");

  const hashedPassword = await bcrypt.hash(password, 10);

  return prisma.user.create({
    data: { name, email, password: hashedPassword },
    select: { id: true, name: true, email: true },
  });
};

export const loginUser = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  const isValid = user && (await bcrypt.compare(password, user.password));

  if (!isValid) throw httpError(401, "Invalid credentials");

  return { id: user.id, name: user.name, email: user.email };
};