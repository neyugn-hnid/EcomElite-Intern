import { redirect } from "react-router";
import { logout } from "~/services/session.server";

export async function loader({ request }: any) {
  return logout(request);
}

export async function action({ request }: any) {
  return logout(request);
}

export default function Logout() {
  return null;
}
