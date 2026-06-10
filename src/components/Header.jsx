import { Navbar, Nav, Container, Badge } from 'react-bootstrap'
import { FaShoppingCart } from 'react-icons/fa'

function Header({ cartCount }) {
  return (
    <Navbar bg="light" expand="lg" sticky="top" className="shadow-sm mb-4">
      <Container>
        <Navbar.Brand href="#home" className="fw-bold">
          SHOP FASHION
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="site-navbar" />
        <Navbar.Collapse id="site-navbar">
          <Nav className="ms-auto align-items-center gap-2">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#products">Products</Nav.Link>
            <Nav.Link href="#products">Men</Nav.Link>
            <Nav.Link href="#products">Women</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
            <Nav.Link href="#cart" className="d-flex align-items-center">
              <FaShoppingCart className="me-2" />
              Cart
              <Badge bg="danger" pill className="ms-2">
                {cartCount}
              </Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header
