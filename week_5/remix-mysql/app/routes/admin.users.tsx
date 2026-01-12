import {useLoaderData, useActionData, useNavigation} from "react-router";
import UserTable from "../components/UserTable";
import { Button } from "react-bootstrap";
import UserModal from "~/components/UserModal";
import { useState, useEffect } from "react";
import ModalConfirm from "~/components/ModalConfirm";

export async function loader() {
  const { getUsers } = await import("~/services/user.server");
  const users = await getUsers();
  return users;
}

export async function action({ request }: any) {
  const { createUser, updateUser, deleteUser } = await import("~/services/user.server");
  const formData = await request.formData();
  const intent = formData.get("intent");
  
  if (intent === "update") {
    const userId = Number(formData.get("userId"));
    await updateUser(userId, {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      age: Number(formData.get("age")),
      hometown: formData.get("hometown") as string,
      birthday: new Date(formData.get("birthday") as string),
      phone: formData.get("phone") as string,
      className: formData.get("className") as string,
    });
  } else if (intent === "create") {
    await createUser({
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      age: Number(formData.get("age")),
      hometown: formData.get("hometown") as string,
      birthday: new Date(formData.get("birthday") as string),
      phone: formData.get("phone") as string,
      className: formData.get("className") as string,
    });
  } else{
    const userId = Number(formData.get("userId"));
    await deleteUser(userId);
  }
  return { success: true };
}


export default function AdminUsers() {
  const users = useLoaderData();
  const actionData = useActionData();
  const navigation = useNavigation();
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  useEffect(() => {
    if (actionData?.success && navigation.state === "idle") {
      setShowModal(false);
      setEditingUser(null);
      setShowConfirmModal(false);
    }
  }, [actionData, navigation.state]);

  const handleEdit = (user: any) => {
    setEditingUser(user);
    setShowModal(true);
  };

  const handleAddNew = () => {
    setEditingUser(null);
    setShowModal(true);
  };

  const handleDelete = (user: any) => {
    setEditingUser(user);
    setShowConfirmModal(true);
  }


  return (
    <>
      <Button variant="primary" className="mb-3" onClick={handleAddNew}>
        Add New User
      </Button>
      <UserTable users={users} onEdit={handleEdit} onDelete={handleDelete} />
      <UserModal show={showModal} onHide={() => setShowModal(false)} user={editingUser} />
      <ModalConfirm show={showConfirmModal} onHide={() => setShowConfirmModal(false)} user={editingUser} />
    </>
  );
}
