import { redirect } from "react-router";
import LoginForm from "~/components/LoginForm";

export async function action({ request }: any) {
  const formData = await request.formData();
  const email = formData.get("email");

  if (!email) {
    return { error: "Email is required" };
  }

  return redirect("/users");
}

export default function Login() {
  return <LoginForm />;
}
