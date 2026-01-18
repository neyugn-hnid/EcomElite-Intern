import { Link } from "react-router";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { useUser } from "~/contexts/UserContext";
import { useTheme } from "~/contexts/ThemeContext";

export default function Header() {
  const { user, isAuthenticated, hasPermission } = useUser();
  const { theme, toggleTheme } = useTheme();
  const section =
    typeof window !== "undefined" ? window.location.pathname : "/";
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={Link} to="/">
          My App
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto" activeKey={section}>
            <Nav.Link as={Link} to="/">
              Home{" "}
            </Nav.Link>
            <Nav.Link as={Link} to="/shop">
              Shop{" "}
            </Nav.Link>
            <Nav.Link as={Link} to="/about">
              About{" "}
            </Nav.Link>
            <Nav.Link as={Link} to="/contact">
              Contact
            </Nav.Link>
          </Nav>
          <Nav>
            <button 
              onClick={toggleTheme} 
              className="theme-toggle-btn me-3"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            {isAuthenticated && user ? (
              <NavDropdown title={user.email} id="basic-nav-dropdown">
                <NavDropdown.Item as={Link} to="/admin">
                  Admin
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/profile">
                  {user.name || user.email}
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/settings">
                  Settings
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as={Link} to="/logout">
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <Nav.Link as={Link} to="/login">
                Login
              </Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
