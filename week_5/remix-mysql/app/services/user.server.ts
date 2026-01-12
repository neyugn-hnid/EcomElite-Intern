import prisma from "../utils/db.server";

export async function getUsers() {
  return prisma.user.findMany();
}

export async function getUserById(id: number) {
  return prisma.user.findUnique({ where: { id } });
}

export async function createUser(data: {
  name: string;
  email: string;
  password: string;
  age: number;
  hometown: string;
  birthday: Date;
  phone: string;
  className: string;
}) {
  return prisma.user.create({ data });
}

export async function updateUser(id: number, data: {
  name?: string;
  email?: string;
  password?: string;
  age?: number;
  hometown?: string;
  birthday?: Date;
  phone?: string;
  className?: string;
}) {
  return prisma.user.update({ where: { id }, data });
}

export async function deleteUser(id: number) {
  return prisma.user.delete({ where: { id } });
}

