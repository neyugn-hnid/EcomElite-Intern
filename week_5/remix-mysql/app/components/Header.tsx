import { Link } from "react-router";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
export default function Header() {

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={Link} to="/">My App</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto" activeKey={"/"}>
            <Nav.Link  as={Link} to="/">Home </Nav.Link>
            <Nav.Link  as={Link} to="/shop">Shop </Nav.Link>
            <Nav.Link  as={Link} to="/about">About </Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
           
          </Nav>
          <Nav>
            <NavDropdown title="Settings" id="basic-nav-dropdown">
              <NavDropdown.Item as={Link} to="/admin">Admin</NavDropdown.Item>
              
              <NavDropdown.Item as={Link} to="/logout">
                Logout
              </NavDropdown.Item>

            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}


// export default function Header() {
//   return (
//     <header className="header">
//       <div className="container">
//         <Link to="/" className="logo">
//           <h1>My App</h1>
//         </Link>
//         <nav className="nav">
//           <Link to="/" className="link">Home</Link>
//           <Link to="/users" className="link">Users</Link>
//           <Link to="/about" className="link">About</Link>
//           <Link to="/admin" className="link">Admin</Link>
//           <Link to="/login" className="link">Login</Link>
//           <Link to="/register" className="link">Register</Link>

//         </nav>
//       </div>
//     </header>
//   );
// }
