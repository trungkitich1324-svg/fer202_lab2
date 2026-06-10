import { Container, Row, Col } from 'react-bootstrap'

function Footer() {
  return (
    <footer id="contact" className="footer-site">
      <Container>
        <Row className="justify-content-between">
          <Col md={6} className="mb-4 mb-md-0 text-start text-white">
            <h3>SHOP FASHION</h3>
            <p>Build a clean and responsive fashion store interface using React and React-Bootstrap.</p>
          </Col>
          <Col md={5} className="text-start text-white">
            <p>Student Name: Phan Văn Bảo Trung</p>
            <p>Student ID: HE195105</p>
            <p>Class: FER202</p>
            <p>Email: trungkitich1324@gmail.com</p>
          </Col>
        </Row>
        <Row className="mt-4">
          <Col className="text-center text-muted">
            <small>© 2026 SHOP FASHION. All rights reserved.</small>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
