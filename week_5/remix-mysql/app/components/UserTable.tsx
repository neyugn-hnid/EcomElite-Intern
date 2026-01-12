import { Table } from "react-bootstrap";

export default function UserTable({
  users,
  onEdit,
  onDelete,
}: {
  users: any[];
  onEdit: (user: any) => void;
  onDelete: (user: any) => void;
}) {
  return (
    <>
      <div className="table-responsive">
        <Table striped bordered hover className="mt-3 user-table">
          <thead>
            <tr>
              <th>
                <span>ID</span>
              </th>
              <th>
                <span>Name</span>
              </th>
              <th>Email</th>

              <th>Birthday</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users &&
              users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    {user.birthday
                      ? new Date(user.birthday).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td>{user.phone}</td>
                  <td>
                    <button className="btn btn-primary btn-sm me-2">
                      View
                    </button>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => onEdit(user)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm "
                      onClick={() => onDelete(user)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </Table>
      </div>
    </>
  );
}
