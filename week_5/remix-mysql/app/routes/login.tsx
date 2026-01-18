import LoginForm from "~/components/LoginForm";
import { createUserSession } from "~/services/session.server";
import { authenticateUser } from "~/services/auth.server";

export async function action({ request }: any) {
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");

  if (!email) {
    return { error: "Email is required" };
  }

  if (!password) {
    return { error: "Password is required" };
  }

  try {
    const user = await authenticateUser(email as string, password as string);
    return createUserSession(user.id, "/");
  } catch (error) {
    return { error: "Invalid email or password" };
  }
}

export default function Login() {
  return <LoginForm />;
}
