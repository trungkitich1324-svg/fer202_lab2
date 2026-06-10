import { Card, Button, Badge } from 'react-bootstrap'

function ProductCard({ product, onAddToCart, disabled }) {
  const formattedPrice = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(product.price)

  return (
    <Card className="h-100 product-card shadow-sm">
      <Card.Img variant="top" src={product.image} alt={product.name} />
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <Card.Title>{product.name}</Card.Title>
          <Badge bg={product.status === 'In Stock' ? 'success' : 'warning'}>
            {product.status}
          </Badge>
        </div>
        <Card.Text className="flex-grow-1 text-muted">{product.description}</Card.Text>
        <div className="d-flex flex-column gap-2 mt-3">
          <div className="fw-semibold fs-5">{formattedPrice}</div>
          <Button
            variant={disabled ? 'secondary' : 'success'}
            onClick={() => onAddToCart(product.id)}
            disabled={disabled}
          >
            {disabled ? 'Added to Cart' : 'Add to Cart'}
          </Button>
        </div>
      </Card.Body>
    </Card>
  )
}

export default ProductCard
