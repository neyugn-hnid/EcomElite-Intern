import { Card, Container, Form, Button } from "react-bootstrap";
import { useTheme } from "~/contexts/ThemeContext";
import { useUser } from "~/contexts/UserContext";

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { user, isAuthenticated } = useUser();

  if (!isAuthenticated) {
    return (
      <Container className="py-4">
        <h2>Settings</h2>
        <p>Vui lòng đăng nhập để truy cập trang này.</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4">Cài đặt</h2>

      <Card className="mb-3">
        <Card.Body>
          <Card.Title>Giao diện</Card.Title>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Chủ đề</Form.Label>
              <Form.Select
                value={theme}
                onChange={(e) => setTheme(e.target.value as "light" | "dark")}
              >
                <option value="light">☀️ Light Mode</option>
                <option value="dark">🌙 Dark Mode</option>
              </Form.Select>
              <Form.Text className="text-muted">
                Chọn chủ đề giao diện phù hợp với bạn
              </Form.Text>
            </Form.Group>
          </Form>
        </Card.Body>
      </Card>

      <Card className="mb-3">
        <Card.Body>
          <Card.Title>Thông tin tài khoản</Card.Title>
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p>
            <strong>Tên:</strong> {user?.name || "Chưa cập nhật"}
          </p>
        </Card.Body>
      </Card>

      <Card>
        <Card.Body>
          <Card.Title>Tùy chọn khác</Card.Title>
          <Button variant="outline-danger" size="sm">
            Xóa tài khoản
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}
