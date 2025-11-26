import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Card className="product-card h-100">
      <Card.Img
        variant="top"
        src={product.image}
        alt={product.title}
        className="product-image"
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title style={{ minHeight: "60px", fontSize: "1rem" }}>
          {product.title.substring(0, 50)}
          {product.title.length > 50 ? "..." : ""}
        </Card.Title>
        <Card.Text className="text-success fw-bold fs-5">
          ${product.price}
        </Card.Text>
        <Button
          as={Link}
          to={`/products/${product.id}`}
          variant="primary"
          className="mt-auto"
        >
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
