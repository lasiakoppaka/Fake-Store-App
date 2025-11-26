import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function Home() {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-lg border-0">
            <Card.Body className="text-center p-5">
              <h1 className="display-4 mb-4">🛍️ Welcome to FakeStore</h1>
              <p className="lead text-muted mb-4">
                Your one-stop shop for amazing products! Browse our collection,
                add new items, and manage your inventory with ease.
              </p>
              <p className="text-muted mb-4">
                This is a demo e-commerce application built with React, React
                Router, and the FakeStore API.
              </p>
              <div className="d-grid gap-3">
                <Button
                  as={Link}
                  to="/products"
                  variant="primary"
                  size="lg"
                  className="py-3"
                >
                  Browse Products
                </Button>
                <Button
                  as={Link}
                  to="/add-product"
                  variant="outline-success"
                  size="lg"
                  className="py-3"
                >
                  Add New Product
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col md={4} className="mb-3">
          <Card className="h-100 text-center border-0 shadow-sm">
            <Card.Body>
              <div className="display-1 mb-3">🛒</div>
              <Card.Title>Browse Products</Card.Title>
              <Card.Text className="text-muted">
                Explore our wide selection of products
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-3">
          <Card className="h-100 text-center border-0 shadow-sm">
            <Card.Body>
              <div className="display-1 mb-3">➕</div>
              <Card.Title>Add Products</Card.Title>
              <Card.Text className="text-muted">
                Create and manage your inventory
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-3">
          <Card className="h-100 text-center border-0 shadow-sm">
            <Card.Body>
              <div className="display-1 mb-3">✏️</div>
              <Card.Title>Edit & Delete</Card.Title>
              <Card.Text className="text-muted">
                Full CRUD operations on products
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
