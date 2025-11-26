import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Spinner,
  Alert,
} from "react-bootstrap";
import axios from "axios";
import DeleteConfirmModal from "../components/DeleteConfirmModal";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        `https://fakestoreapi.com/products/${id}`
      );
      setProduct(response.data);
    } catch (err) {
      setError("Failed to fetch product details. Please try again later.");
      console.error("Error fetching product:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`https://fakestoreapi.com/products/${id}`);
      alert("Product deleted successfully! (Mock API - not persisted)");
      navigate("/products");
    } catch (err) {
      alert("Failed to delete product. Please try again.");
      console.error("Error deleting product:", err);
    }
    setShowDeleteModal(false);
  };

  if (loading) {
    return (
      <Container className="loading-container">
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container className="error-container">
        <Alert variant="danger">
          <Alert.Heading>Product Not Found</Alert.Heading>
          <p>{error || "The product you are looking for does not exist."}</p>
          <Button variant="primary" onClick={() => navigate("/products")}>
            Back to Products
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Button
        variant="outline-secondary"
        className="mb-3"
        onClick={() => navigate("/products")}
      >
        ← Back to Products
      </Button>

      <Row>
        <Col md={6} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Body className="text-center p-5">
              <img
                src={product.image}
                alt={product.title}
                className="product-detail-image img-fluid"
              />
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <h1 className="mb-3">{product.title}</h1>

          <div className="mb-3">
            <Badge bg="secondary" className="me-2">
              {product.category}
            </Badge>
          </div>

          <h2 className="text-success mb-4">${product.price}</h2>

          <Card className="mb-4 border-0 shadow-sm">
            <Card.Body>
              <Card.Title>Description</Card.Title>
              <Card.Text>{product.description}</Card.Text>
            </Card.Body>
          </Card>

          <div className="d-flex gap-2 flex-wrap">
            <Button variant="success" size="lg" className="btn-spacing">
              🛒 Add to Cart
            </Button>
            <Button
              variant="primary"
              size="lg"
              className="btn-spacing"
              onClick={() => navigate(`/edit-product/${product.id}`)}
            >
              ✏️ Edit Product
            </Button>
            <Button
              variant="danger"
              size="lg"
              className="btn-spacing"
              onClick={() => setShowDeleteModal(true)}
            >
              🗑️ Delete Product
            </Button>
          </div>

          <Alert variant="info" className="mt-4">
            <small>
              <strong>Note:</strong> This uses FakeStore API for testing.
              Changes won't persist permanently.
            </small>
          </Alert>
        </Col>
      </Row>

      <DeleteConfirmModal
        show={showDeleteModal}
        handleClose={() => setShowDeleteModal(false)}
        handleConfirm={handleDelete}
        productTitle={product.title}
      />
    </Container>
  );
}

export default ProductDetails;
