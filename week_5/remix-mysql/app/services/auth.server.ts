import prisma from "../utils/db.server";

export async function authenticateUser(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (user && user.password === password) {
    // In a real application, use bcrypt to hash and compare passwords
    return user;
  }
  throw new Error("Invalid email or password");
}

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}) {
  return prisma.user.create({ data });
}
 


  