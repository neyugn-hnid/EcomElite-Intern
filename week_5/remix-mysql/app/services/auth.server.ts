import prisma from "../utils/db.server";

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}) {
  return prisma.user.create({ data });
}
 