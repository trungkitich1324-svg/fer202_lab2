import { Row, Col } from 'react-bootstrap'
import ProductCard from './ProductCard'

function ProductList({ products, onAddToCart, addedItems }) {
  return (
    <Row className="g-4">
      {products.map((product) => (
        <Col key={product.id} xs={12} sm={6} lg={4}>
          <ProductCard
            product={product}
            onAddToCart={onAddToCart}
            disabled={!!addedItems[product.id]}
          />
        </Col>
      ))}
    </Row>
  )
}

export default ProductList
