import { Form, useActionData } from "react-router";
import { Form as BootstrapForm } from "react-bootstrap";

export default function Register() {
  const actionData = useActionData<{ error?: string }>();

  return (
    <Form method="post" style={{ maxWidth: "400px", margin: "0 auto" }}>
      {actionData?.error && (
        <p style={{ color: "red" }}>{actionData.error}</p>
      )}

      <BootstrapForm.Group className="mb-3">
        <BootstrapForm.Label>Name</BootstrapForm.Label>
        <BootstrapForm.Control
          name="name"
          type="text"
          placeholder="Enter your name"
        />
      </BootstrapForm.Group>

      <BootstrapForm.Group className="mb-3">
        <BootstrapForm.Label>Email</BootstrapForm.Label>
        <BootstrapForm.Control
          name="email"
          type="email"
          placeholder="Enter your email"
        />
      </BootstrapForm.Group>

      <BootstrapForm.Group className="mb-3">
        <BootstrapForm.Label>Password</BootstrapForm.Label>
        <BootstrapForm.Control
          name="password"
          type="password"
          placeholder="Enter your password"
        />
      </BootstrapForm.Group>

      <button type="submit" className="btn btn-primary">
        Register
      </button>
    </Form>
  );
}
