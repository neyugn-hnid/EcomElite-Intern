import { redirect } from "react-router"
import RegisterForm from "~/components/RegisterForm";
import { registerUser } from "~/services/auth.server";

export async function action({ request }: any) {
    const formData = await request.formData();
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    if (!name || !email || !password) {
        return { error: "All fields are required" };
    }

    await registerUser({
        name: name as string,
        email: email as string,
        password: password as string,
    });
    return redirect("/login");;
}

export default function Register() {
    return <RegisterForm />;
}