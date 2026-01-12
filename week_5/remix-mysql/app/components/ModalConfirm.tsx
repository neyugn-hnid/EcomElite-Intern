import { Modal, Button } from "react-bootstrap";
import { Form } from "react-router";

export default function ModalConfirm({
  show,
  onHide,
  user,
}: {
  show: boolean;
  onHide: () => void;
  user?: any;
}) {
  return (
    <Modal show={show} onHide={onHide} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>Delete User</Modal.Title>
      </Modal.Header>
      <Form method="post">
        <input type="hidden" name="intent" value="delete" />
        <input type="hidden" name="userId" value={user?.id} />
        <Modal.Body>
          Are you sure you want to delete this user?
          <br />
          <strong>{`email: ${user && user.email}`}</strong>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} type="button">
            Close
          </Button>
          <Button variant="danger" type="submit">Delete</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
