import { Modal, Button } from "react-bootstrap";
import { Form as BootstrapForm } from "react-bootstrap";
import { Form } from "react-router";

export default function UserModal({
  show,
  onHide,
  user,
}: {
  show: boolean;
  onHide: () => void;
  user?: any;
}) {
  const isEditing = !!user;
  const formatDateForInput = (date: string | Date | null) => {
    if (!date) return "";
    const d = new Date(date);
    return d.toISOString().split("T")[0];
  };

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      backdrop="static"
      keyboard={false}
    >
      <Modal.Header closeButton>
        <Modal.Title>{isEditing ? "Edit User" : "Add New User"}</Modal.Title>
      </Modal.Header>
      <Form method="post">
        <input type="hidden" name="intent" value={isEditing ? "update" : "create"} />
        {isEditing && <input type="hidden" name="userId" value={user.id} />}
        <Modal.Body>
          <div>
            <BootstrapForm.Label htmlFor="inputName">Name</BootstrapForm.Label>
            <BootstrapForm.Control
              type="text"
              id="inputName"
              name="name"
              defaultValue={user?.name || ""}
              required
            />
            <BootstrapForm.Label htmlFor="inputEmail">
              Email
            </BootstrapForm.Label>
            <BootstrapForm.Control
              type="text"
              id="inputEmail"
              name="email"
              defaultValue={user?.email || ""}
              required
            />
            <BootstrapForm.Label htmlFor="inputPassword">
              Password
            </BootstrapForm.Label>
            <BootstrapForm.Control
              type="password"
              id="inputPassword"
              name="password"
              defaultValue={user?.password || ""}
            />
            <BootstrapForm.Label htmlFor="inputAge">Age</BootstrapForm.Label>
            <BootstrapForm.Control
              type="number"
              id="inputAge"
              name="age"
              defaultValue={user?.age || ""}
              required
            />
            <BootstrapForm.Label htmlFor="inputHometown">
              Hometown
            </BootstrapForm.Label>
            <BootstrapForm.Control
              type="text"
              id="inputHometown"
              name="hometown"
              defaultValue={user?.hometown || ""}
              required
            />
            <BootstrapForm.Label htmlFor="inputBirthday">
              Birthday
            </BootstrapForm.Label>
            <BootstrapForm.Control
              type="date"
              id="inputBirthday"
              name="birthday"
              defaultValue={formatDateForInput(user?.birthday)}
              required
            />
            <BootstrapForm.Label htmlFor="inputPhone">
              Phone
            </BootstrapForm.Label>
            <BootstrapForm.Control 
              type="text" 
              id="inputPhone" 
              name="phone"
              defaultValue={user?.phone || ""}
            />
            <BootstrapForm.Label htmlFor="inputClassName">
              Class
            </BootstrapForm.Label>
            <BootstrapForm.Control
              type="text"
              id="inputClassName"
              name="className"
              defaultValue={user?.className || ""}
              required
            />
          </div>
        </Modal.Body>
        <Modal.Footer className="d-flex justify-content-between w-100 px-4">
          <Button
            variant="secondary"
            className="btn btn-md w-25"
            onClick={onHide}
            type="button"
          >
            Cancel
          </Button>
          <Button variant="success" className="btn btn-md w-25" type="submit" >
            {isEditing ? "Update" : "Add"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
