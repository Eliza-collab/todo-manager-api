import { prisma } from "../config/db.js";

const httpError = (status, message) => {
  const error = new Error(message);
  error.status = status;
  return error;
};


const findOwnedTask = async (id, userId) => {
  const task = await prisma.task.findFirst({ where: { id, userId } });
  if (!task) throw httpError(404, "Task not found");
  return task;
};

export const createTask = (userId, { title, description, priority }) => {
  return prisma.task.create({
    data: { title, description, priority, userId },
  });
};

export const getTasks = (userId) => {
  return prisma.task.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
};

export const getTask = (id, userId) => findOwnedTask(id, userId);

export const updateTask = async (id, userId, { title, description, completed, priority }) => {
  await findOwnedTask(id, userId);

  return prisma.task.update({
    where: { id },
    data: { title, description, completed, priority },
  });
};

export const deleteTask = async (id, userId) => {
  await findOwnedTask(id, userId);
  await prisma.task.delete({ where: { id } });
};